import type { Book } from "./books";

export interface CartItem extends Book {
  cartId: string;
  quantity: number;
  baseBook: Book;
}

export const checkoutFormats = [
  "Hardcover",
  "Paperback",
  "Mass Market Paperback",
  "Library Binding",
] as const;

export const checkoutConditions = ["Like New", "Very Good", "Good", "Acceptable", "New"] as const;

export const checkoutFormatPrices: Record<string, number> = {
  Hardcover: 17.49,
  Paperback: 4.49,
  "Mass Market Paperback": 5.89,
  "Library Binding": 36.49,
};

export const checkoutConditionPrices: Record<string, number> = {
  "Like New": 11.29,
  "Very Good": 8.59,
  Good: 4.49,
  Acceptable: 3.79,
  New: 13.87,
};

export function calculateCheckoutPrice(condition: string, format: string) {
  const formatPrice = checkoutFormatPrices[format] ?? checkoutFormatPrices.Paperback;
  const conditionPrice = checkoutConditionPrices[condition] ?? checkoutConditionPrices.Good;
  return formatPrice * (conditionPrice / checkoutConditionPrices.Good);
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
  billingAddress?: CheckoutAddress;
}
