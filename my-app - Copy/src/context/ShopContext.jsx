import React, { createContext, useState } from "react";
import { products } from "../assets/assets";
import { useNavigate, useNavigation } from "react-router-dom";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const currency = "$";
  const delivery_fee = 10;

  // SearchBar states
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // Cart items state: { productId: { size: quantity } }
  const [cartItems, setCartItems] = useState({});
const navigate=useNavigate();


  const addToCart = (itemId, size = "Standard") => {
    // Ensure a valid size is always used
    if (!size) size = "Standard";

    // Deep copy existing cart to avoid state mutation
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

  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    setCartItems(cartData);
  };

  const getCartAmount=()=>{
    let totalAmount=0;
    for(const items in cartItems){
      let itemInfo=products.find((product)=>product._id===items);
      for(const item in cartItems[items]){
        try{
          if(cartItems[items][item] >0){
           totalAmount+=itemInfo.price*cartItems[items][item];
          }
        } catch(error){

        }
      }

    }
    return totalAmount;

  }

     

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    navigate,
    getCartAmount
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
