import React, { createContext, useReducer, useContext, ReactNode, useEffect } from "react";
import { BookItem, ShoppingCart } from "../types";

// Define action types
type Action = { type: "ADD_BOOK"; book: BookItem } | { type: "UPDATE_QUANTITY"; book: BookItem; quantity: number } | { type: "CLEAR_CART" };

const storageKey = "cart";

// Define the initial state (empty cart instance used as fallback)
const initialState: ShoppingCart = new ShoppingCart();

// Create the reducer function
const cloneCart = (src: ShoppingCart): ShoppingCart => {
  const next = new ShoppingCart();
  for (const it of src.items) {
    for (let i = 0; i < it.quantity; i++) {
      next.addBook(it.book);
    }
  }
  return next;
};

const cartReducer = (state: ShoppingCart, action: Action): ShoppingCart => {
  switch (action.type) {
    case "ADD_BOOK":
      const next = cloneCart(state);
      next.addBook(action.book);
      return next;
    case "UPDATE_QUANTITY": {
      const updated = cloneCart(state);
      updated.update(action.book, action.quantity);
      return updated;
    }
    case "CLEAR_CART": {
      const cleared = new ShoppingCart();
      return cleared;
    }
    default:
      return state;
  }
};

// Create context
interface CartContextType {
  cart: ShoppingCart;
  dispatch: React.Dispatch<Action>;
}

const CartContext = createContext<CartContextType>({ cart: initialState, dispatch: () => null });

// Create provider component
export const CartProvider = ({ children }: { children: ReactNode }) => {
  // Initialize reducer state from localStorage when possible
  const initializer = (initState: ShoppingCart) => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return initState;
      const parsed = JSON.parse(raw) as Array<{ book: BookItem; quantity: number }>;
      if (!Array.isArray(parsed)) return initState;
      const next = new ShoppingCart();
      for (const it of parsed) {
        // add the book 'quantity' times (ShoppingCart has no direct constructor)
        for (let i = 0; i < (it.quantity || 0); i++) {
          next.addBook(it.book);
        }
      }
      return next;
    } catch (error) {
      console.error("Failed to parse cart from localStorage:", error);
      return initState;
    }
  };

  const [cart, dispatch] = useReducer(cartReducer, initialState, initializer);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    try {
      const serial = cart.items.map((it) => ({ book: it.book, quantity: it.quantity }));
      localStorage.setItem(storageKey, JSON.stringify(serial));
    } catch (error) {
      console.error("Failed to persist cart to localStorage:", error);
    }
  }, [cart]);

  return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>;
};

// Create custom hook to use shopping cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
