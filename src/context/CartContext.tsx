import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Phone, CartItem, WishlistItem } from "@/types/phone";
import { toast } from "sonner";

interface CartContextType {
  cartItems: CartItem[];
  wishlistItems: WishlistItem[];
  addToCart: (phone: Phone, quantity?: number) => void;
  removeFromCart: (phoneId: string) => void;
  updateQuantity: (phoneId: string, quantity: number) => void;
  clearCart: () => void;
  addToWishlist: (phone: Phone) => void;
  removeFromWishlist: (phoneId: string) => void;
  isInWishlist: (phoneId: string) => boolean;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToCart = (phone: Phone, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.phone.id === phone.id);
      if (existing) {
        toast.success(`Updated ${phone.name} quantity in cart`);
        return prev.map((item) =>
          item.phone.id === phone.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, phone.stock) }
            : item
        );
      }
      toast.success(`Added ${phone.name} to cart`);
      return [...prev, { phone, quantity }];
    });
  };

  const removeFromCart = (phoneId: string) => {
    setCartItems((prev) => {
      const item = prev.find((item) => item.phone.id === phoneId);
      if (item) {
        toast.info(`Removed ${item.phone.name} from cart`);
      }
      return prev.filter((item) => item.phone.id !== phoneId);
    });
  };

  const updateQuantity = (phoneId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(phoneId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.phone.id === phoneId
          ? { ...item, quantity: Math.min(quantity, item.phone.stock) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    toast.info("Cart cleared");
  };

  const addToWishlist = (phone: Phone) => {
    setWishlistItems((prev) => {
      const existing = prev.find((item) => item.phone.id === phone.id);
      if (existing) {
        toast.info(`${phone.name} is already in your wishlist`);
        return prev;
      }
      toast.success(`Added ${phone.name} to wishlist`);
      return [...prev, { phone, addedAt: new Date() }];
    });
  };

  const removeFromWishlist = (phoneId: string) => {
    setWishlistItems((prev) => {
      const item = prev.find((item) => item.phone.id === phoneId);
      if (item) {
        toast.info(`Removed ${item.phone.name} from wishlist`);
      }
      return prev.filter((item) => item.phone.id !== phoneId);
    });
  };

  const isInWishlist = (phoneId: string) => {
    return wishlistItems.some((item) => item.phone.id === phoneId);
  };

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.phone.price * item.quantity,
    0
  );

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        wishlistItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
