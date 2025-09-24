// ProductContext.js
import React, { createContext, useState } from 'react';
export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const addProductToContext = (p) => setProducts(prev => [p, ...prev]);

  return (
    <ProductContext.Provider value={{ products, addProductToContext }}>
      {children}
    </ProductContext.Provider>
  );
}
export default ProductProvider;