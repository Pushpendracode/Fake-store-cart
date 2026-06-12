import { useState } from "react";

const useCart = () => {
  const [cartItems, setCartItems] = useState([]);

  // Add product only if not already in cart
  const addToCart = (product) => {
    setCartItems((prev) => {
      const alreadyIn = prev.some((item) => item.id === product.id);
      return alreadyIn ? prev : [...prev, product];
    });
  };

  // Remove product by id
  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  return { cartItems, addToCart, removeFromCart };
};

export default useCart;