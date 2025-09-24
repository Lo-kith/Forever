import React, { createContext, useState, useMemo } from "react";
import { products } from "../assets/assets";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const currency = "$";
  const delivery_fee = 10;

  // SearchBar states
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // Cart items state: { productId: { size: quantity } }
  const [cartItems, setCartItems] = useState({});
  const navigate = useNavigate();

  const addToCart = (itemId, size = "Standard") => {
    const cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
        if (cartData[itemId][size]) {
            cartData[itemId][size] += 1;
        } else {
            cartData[itemId][size] = 1;
        }
    } else {
        cartData[itemId] = {};
        cartData[itemId][size] = 1;
    }

    setCartItems(cartData);
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        try {
          if (cartItems[productId][size] > 0) {
            totalCount += cartItems[productId][size];
          }
        } catch (error) {
          console.error("Cart count error:", error);
        }
      }
    }
    return totalCount;
  };

  const updateQuantity = (cartItemId, newQty) => {
    // Corrected to handle the `cartItems` object structure
    const updatedCartItems = structuredClone(cartItems);
    
    // Split the unique ID to get productId and size
    const [productId, size] = cartItemId.split('-');
    
    if (updatedCartItems[productId] && updatedCartItems[productId][size]) {
      updatedCartItems[productId][size] = newQty;
      setCartItems(updatedCartItems);
    }
  };

  const removeFromCart = (cartItemId) => {
    const updatedCartItems = structuredClone(cartItems);
    
    // Split the unique ID to get productId and size
    const [productId, size] = cartItemId.split('-');

    if (updatedCartItems[productId] && updatedCartItems[productId][size]) {
      delete updatedCartItems[productId][size];
      if (Object.keys(updatedCartItems[productId]).length === 0) {
        delete updatedCartItems[productId];
      }
      setCartItems(updatedCartItems);
    }
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      if (itemInfo) {
        for (const size in cartItems[items]) {
          try {
            if (cartItems[items][size] > 0) {
              totalAmount += itemInfo.price * cartItems[items][size];
            }
          } catch (error) {
            // Error handling
          }
        }
      }
    }
    return totalAmount;
  };

  // Convert the `cartItems` object into the `cartData` array format for the Cart component
  const cartData = useMemo(() => {
    const data = [];
    for (const productId in cartItems) {
      const product = products.find(p => p._id === productId);
      if (product) {
        for (const size in cartItems[productId]) {
          data.push({
            _id: `${productId}-${size}`, // Use a unique ID
            productId: productId,
            size: size,
            quantity: cartItems[productId][size],
            product: product // Pass the full product object for display
          });
        }
      }
    }
    return data;
  }, [cartItems, products]);

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartData, // Pass the new array-based cart data
    cartItems, // You can still keep the object for internal use
    addToCart,
    getCartCount,
    updateQuantity,
    removeFromCart,
    navigate,
    getCartAmount
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;