import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import "./index.css";
import App from "./App.jsx";
import ShopContextProvider from './context/ShopContext.jsx';




const container = document.getElementById("root");
const root = createRoot(container);

root.render(
 
    <BrowserRouter>
    <ShopContextProvider>
      <App />
    </ShopContextProvider>
    </BrowserRouter>
 
);
