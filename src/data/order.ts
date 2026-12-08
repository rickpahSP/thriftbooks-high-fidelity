import type { Book } from "./books";

export interface CartItem extends Book {
  cartId: string;
  quantity: number;
  baseBook: Book;
}

export interface CheckoutAddress {
  firstName: string;
  lastName: string;
  business: string;
  street: string;
  apt: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
}

export interface OrderReceipt {
  itemCount: number;
  subtotal: number;
  shipping: number;
  shippingMethod: string;
  total: number;
  paymentMethod: string;
  address: CheckoutAddress;
}
