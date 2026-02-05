export interface CartItem {
  productSlug: string;
  productName: string;
  pricePerUnit: number;
  imageUrl: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  subtotal: number;
  total: number;
}
