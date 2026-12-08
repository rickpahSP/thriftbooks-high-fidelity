import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { books, type Book } from "../data/books";
import { calculateCheckoutPrice, type CartItem } from "../data/order";

interface CartContextValue {
  cartItems: CartItem[];
  cartCount: number;
  setCartItems: Dispatch<SetStateAction<CartItem[]>>;
  addToCart: (book: Book, quantity: number) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function getCartId(book: Book) {
  return `${book.isbn}:${book.format}:${book.condition}`;
}

function createInitialCart(): CartItem[] {
  return books.slice(0, 2).map((book) => {
    const price = calculateCheckoutPrice(book.condition, book.format);
    const pricedBook = { ...book, price: `$${price.toFixed(2)}` };
    return {
      ...pricedBook,
      cartId: getCartId(pricedBook),
      quantity: 1,
      baseBook: pricedBook,
    };
  });
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(createInitialCart);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  function addToCart(book: Book, quantity: number) {
    const price = calculateCheckoutPrice(book.condition, book.format);
    const cartBook = { ...book, price: `$${price.toFixed(2)}` };
    const cartId = getCartId(cartBook);
    setCartItems((current) => {
      const existingItem = current.find((item) => item.cartId === cartId);
      if (existingItem) {
        return current.map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }

      return [
        ...current,
        {
          ...cartBook,
          cartId,
          quantity,
          baseBook: cartBook,
        },
      ];
    });
  }

  return (
    <CartContext.Provider value={{ cartItems, cartCount, setCartItems, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }
  return context;
}
