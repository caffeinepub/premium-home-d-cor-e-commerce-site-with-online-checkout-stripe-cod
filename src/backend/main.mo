import Stripe "stripe/stripe";
import AccessControl "authorization/access-control";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Set "mo:core/Set";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import OutCall "http-outcalls/outcall";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Types
  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product Types
  public type Product = {
    slug : Text;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    imageUrl : Text;
    imageUrls : [Text]; // Support for multiple images, frontend uses images()[0]
    stock : Nat;
  };

  let products = Map.fromIter<Text, Product>(
    [(
      "azure-gold-leaf-wall-hook",
      {
        slug = "azure-gold-leaf-wall-hook";
        name = "Azure & Gold Leaf Wall Hook – Premium Decorative Metal Hook";
        description =
          "Elegant hand-sculpted leaf-shaped wall hook in blue, gold, and ivory. Crafted from resilient aluminum and finished with lacquer for durability. Perfect for coats, bags, hats, and more. Dimensions: 20.5x10.16 cm. Includes mounting hardware. Available sizes: Medium & Large.";
        price = 349;
        category = "Home Decor";
        imageUrl = "/media/gold-leaf-hook.webp";
        imageUrls =
          [
            "/media/gold-leaf-hook.webp",
            "/media/gold-leaf-hook.webp",
            "/media/azure-leaf-hook.webp",
            "/media/azure-big-leaf-hook.webp",
          ];
        stock = 100;
      },
    )].values()
  );

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    products.add(product.slug, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    products.add(product.slug, product);
  };

  public shared ({ caller }) func deleteProduct(productSlug : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    products.remove(productSlug);
  };

  public query func getProductBySlug(slug : Text) : async ?Product {
    products.get(slug);
  };

  public query func getProductsByCategory(category : Text) : async [Product] {
    let filtered = products.values().filter(func(p : Product) : Bool { p.category == category }).toArray();
    filtered;
  };

  public query func getProductsByPriceRange(minPrice : Nat, maxPrice : Nat) : async [Product] {
    let filtered = products.values().filter(
      func(p : Product) : Bool {
        p.price >= minPrice and p.price <= maxPrice
      }
    ).toArray();
    filtered;
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getAllCategories() : async [Text] {
    let categories = Set.empty<Text>();
    for (product in products.values()) {
      categories.add(product.category);
    };
    categories.toArray();
  };

  // Order Types
  public type PaymentMethod = {
    #cashOnDelivery;
    #stripe : { sessionId : Text };
  };

  public type OrderStatus = {
    #pending;
    #confirmed;
    #processing;
    #shipped;
    #delivered;
    #cancelled;
  };

  public type OrderItem = {
    productSlug : Text;
    productName : Text;
    quantity : Nat;
    pricePerUnit : Nat;
  };

  public type ShippingDetails = {
    name : Text;
    email : Text;
    phone : Text;
    address : Text;
    city : Text;
    postalCode : Text;
    country : Text;
  };

  public type OrderStatusHistory = {
    status : OrderStatus;
    timestamp : Int;
    note : Text;
  };

  public type Order = {
    orderId : Text;
    customer : Principal;
    items : [OrderItem];
    shippingDetails : ShippingDetails;
    paymentMethod : PaymentMethod;
    totalAmount : Nat;
    status : OrderStatus;
    statusHistory : [OrderStatusHistory];
    createdAt : Int;
  };

  let orders = Map.empty<Text, Order>();
  var orderCounter : Nat = 0;

  func generateOrderId() : Text {
    orderCounter += 1;
    "ORD-" # orderCounter.toText();
  };

  public shared ({ caller }) func createOrder(
    items : [OrderItem],
    shippingDetails : ShippingDetails,
    paymentMethod : PaymentMethod
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can create orders");
    };

    let orderId = generateOrderId();
    let totalAmount = items.foldLeft(
      0,
      func(acc, item) { acc + (item.quantity * item.pricePerUnit) }
    );

    let now = Time.now();
    let initialStatus : OrderStatusHistory = {
      status = #pending;
      timestamp = now;
      note = "Order created";
    };

    let order : Order = {
      orderId = orderId;
      customer = caller;
      items = items;
      shippingDetails = shippingDetails;
      paymentMethod = paymentMethod;
      totalAmount = totalAmount;
      status = #pending;
      statusHistory = [initialStatus];
      createdAt = now;
    };

    orders.add(orderId, order);
    orderId;
  };

  public query ({ caller }) func getOrder(orderId : Text) : async ?Order {
    switch (orders.get(orderId)) {
      case (null) { null };
      case (?order) {
        if (order.customer != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own orders");
        };
        ?order;
      };
    };
  };

  public query ({ caller }) func getMyOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view orders");
    };

    orders.values().filter(func(order : Order) : Bool {
      order.customer == caller
    }).toArray();
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray();
  };

  public shared ({ caller }) func updateOrderStatus(
    orderId : Text,
    newStatus : OrderStatus,
    note : Text
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };

    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        let statusUpdate : OrderStatusHistory = {
          status = newStatus;
          timestamp = Time.now();
          note = note;
        };

        let updatedOrder : Order = {
          orderId = order.orderId;
          customer = order.customer;
          items = order.items;
          shippingDetails = order.shippingDetails;
          paymentMethod = order.paymentMethod;
          totalAmount = order.totalAmount;
          status = newStatus;
          statusHistory = order.statusHistory.concat([statusUpdate]);
          createdAt = order.createdAt;
        };

        orders.add(orderId, updatedOrder);
      };
    };
  };

  // Review Types
  public type Review = {
    productSlug : Text;
    reviewer : Principal;
    reviewerName : Text;
    rating : Nat; // 1-5
    comment : Text;
    createdAt : Int;
  };

  let reviews = Map.empty<Text, [Review]>(); // productSlug -> [Review]

  public shared ({ caller }) func submitReview(
    productSlug : Text,
    rating : Nat,
    comment : Text
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can submit reviews");
    };

    if (rating < 1 or rating > 5) {
      Runtime.trap("Invalid rating: must be between 1 and 5");
    };

    switch (products.get(productSlug)) {
      case (null) { Runtime.trap("Product not found") };
      case (?_) {};
    };

    let reviewerName = switch (userProfiles.get(caller)) {
      case (null) { "Anonymous" };
      case (?profile) { profile.name };
    };

    let review : Review = {
      productSlug = productSlug;
      reviewer = caller;
      reviewerName = reviewerName;
      rating = rating;
      comment = comment;
      createdAt = Time.now();
    };

    let existingReviews = switch (reviews.get(productSlug)) {
      case (null) { [] };
      case (?revs) { revs };
    };

    reviews.add(productSlug, existingReviews.concat([review]));
  };

  public query func getProductReviews(productSlug : Text) : async [Review] {
    switch (reviews.get(productSlug)) {
      case (null) { [] };
      case (?revs) { revs };
    };
  };

  public shared ({ caller }) func deleteReview(
    productSlug : Text,
    reviewIndex : Nat
  ) : async () {
    switch (reviews.get(productSlug)) {
      case (null) { Runtime.trap("No reviews found for this product") };
      case (?revs) {
        if (reviewIndex >= revs.size()) {
          Runtime.trap("Review index out of bounds");
        };

        let review = revs[reviewIndex];

        if (review.reviewer != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only delete your own reviews");
        };

        let updatedReviews = Array.tabulate(
          revs.size() - 1,
          func(i : Nat) : Review {
            if (i < reviewIndex) { revs[i] } else { revs[i + 1] };
          },
        );

        reviews.add(productSlug, updatedReviews);
      };
    };
  };

  // Stripe integration
  var configuration : ?Stripe.StripeConfiguration = null;

  public query func isStripeConfigured() : async Bool {
    configuration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    configuration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (configuration) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  // Store session ownership for authorization
  let stripeSessions = Map.empty<Text, Principal>(); // sessionId -> customer

  public shared ({ caller }) func createCheckoutSession(
    items : [Stripe.ShoppingItem],
    successUrl : Text,
    cancelUrl : Text
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can checkout");
    };

    let sessionId = await Stripe.createCheckoutSession(
      getStripeConfiguration(),
      caller,
      items,
      successUrl,
      cancelUrl,
      transform,
    );

    stripeSessions.add(sessionId, caller);
    sessionId;
  };

  public shared ({ caller }) func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    switch (stripeSessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?owner) {
        if (owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own checkout sessions");
        };
      };
    };

    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
