import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    name: string;
    email: string;
    phone: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type PaymentMethod = {
    __kind__: "stripe";
    stripe: {
        sessionId: string;
    };
} | {
    __kind__: "cashOnDelivery";
    cashOnDelivery: null;
};
export interface ShippingDetails {
    country: string;
    city: string;
    postalCode: string;
    name: string;
    email: string;
    address: string;
    phone: string;
}
export interface OrderItem {
    productName: string;
    pricePerUnit: bigint;
    productSlug: string;
    quantity: bigint;
}
export interface Order {
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    customer: Principal;
    createdAt: bigint;
    statusHistory: Array<OrderStatusHistory>;
    orderId: string;
    totalAmount: bigint;
    items: Array<OrderItem>;
    shippingDetails: ShippingDetails;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface OrderStatusHistory {
    status: OrderStatus;
    note: string;
    timestamp: bigint;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface Review {
    createdAt: bigint;
    reviewerName: string;
    productSlug: string;
    comment: string;
    rating: bigint;
    reviewer: Principal;
}
export interface Product {
    imageUrls: Array<string>;
    name: string;
    slug: string;
    description: string;
    stock: bigint;
    imageUrl: string;
    category: string;
    price: bigint;
}
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    pending = "pending",
    delivered = "delivered",
    confirmed = "confirmed",
    processing = "processing"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(product: Product): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createOrder(items: Array<OrderItem>, shippingDetails: ShippingDetails, paymentMethod: PaymentMethod): Promise<string>;
    deleteProduct(productSlug: string): Promise<void>;
    deleteReview(productSlug: string, reviewIndex: bigint): Promise<void>;
    getAllCategories(): Promise<Array<string>>;
    getAllOrders(): Promise<Array<Order>>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyOrders(): Promise<Array<Order>>;
    getOrder(orderId: string): Promise<Order | null>;
    getProductBySlug(slug: string): Promise<Product | null>;
    getProductReviews(productSlug: string): Promise<Array<Review>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getProductsByPriceRange(minPrice: bigint, maxPrice: bigint): Promise<Array<Product>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    submitReview(productSlug: string, rating: bigint, comment: string): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateOrderStatus(orderId: string, newStatus: OrderStatus, note: string): Promise<void>;
    updateProduct(product: Product): Promise<void>;
}
