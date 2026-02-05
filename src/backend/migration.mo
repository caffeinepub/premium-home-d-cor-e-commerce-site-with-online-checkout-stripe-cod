import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type OldProduct = {
    slug : Text;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    imageUrl : Text;
    stock : Nat;
  };

  type OldActor = {
    products : Map.Map<Text, OldProduct>;
  };

  type NewProduct = {
    slug : Text;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    imageUrl : Text;
    imageUrls : [Text];
    stock : Nat;
  };

  type NewActor = {
    products : Map.Map<Text, NewProduct>;
  };

  public func run(old : OldActor) : NewActor {
    let newProducts = old.products.map<Text, OldProduct, NewProduct>(
      func(_slug, oldProduct) {
        {
          slug = oldProduct.slug;
          name = oldProduct.name;
          description = oldProduct.description;
          price = oldProduct.price;
          category = oldProduct.category;
          imageUrl = oldProduct.imageUrl;
          imageUrls = [oldProduct.imageUrl];
          stock = oldProduct.stock;
        };
      }
    );
    { products = newProducts };
  };
};
