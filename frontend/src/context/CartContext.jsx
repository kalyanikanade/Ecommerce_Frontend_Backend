import { createContext, useContext, useState, useEffect } from "react";
import { authFetch } from "../utils/auth";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;

  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  // =========================
  // Fetch Cart
  // =========================
  const fetchCart = async () => {
    try {
      const res = await authFetch(`${BASEURL}/api/cart/`);

      // ✅ if API not ok
      if (!res.ok) {
        setCartItems([]);
        setTotal(0);
        return;
      }

      // ✅ check content type before parsing JSON
      const contentType = res.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        console.error("API did not return JSON");
        setCartItems([]);
        setTotal(0);
        return;
      }

      const data = await res.json();
      console.log("Cart Data:", data);

      if (Array.isArray(data)) {
        setCartItems(data);
        setTotal(0);
      } else {
        setCartItems(data.items || []);
        setTotal(data.total || 0);
      }

    } catch (error) {
      console.error("Cart fetch error:", error);
      setCartItems([]);
      setTotal(0);
    }
  };

  // useEffect(() => {
  //   fetchCart();
  // }, []);
  useEffect(() => {
  const token = localStorage.getItem("access");

  if (token) {
    fetchCart();
  }
}, []);

  // =========================
  // Add
  // =========================
  const addToCart = async (productId) => {
    await authFetch(`${BASEURL}/api/cart/add/`, {
      method: "POST",
      body: JSON.stringify({ product_id: productId }),
    });

    fetchCart();
  };

  // =========================
  // Remove
  // =========================
  const removeFromCart = async (itemId) => {
    await authFetch(`${BASEURL}/api/cart/remove/`, {
      method: "POST",
      body: JSON.stringify({ item_id: itemId }),
    });

    fetchCart();
  };

  // =========================
  // Update
  // =========================
  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) {
      removeFromCart(itemId);
      return;
    }

    await authFetch(`${BASEURL}/api/cart/update/`, {
      method: "POST",
      body: JSON.stringify({ item_id: itemId, quantity }),
    });

    fetchCart();
  };

  const clearCart = () => {
    setCartItems([]);
    setTotal(0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);