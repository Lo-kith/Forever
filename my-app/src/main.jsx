// index.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import "./index.css";
import App from "./App.jsx";
import ShopContextProvider from './context/ShopContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx'; // <- import AuthProvider

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <AuthProvider>
      <ShopContextProvider>
        <App />
      </ShopContextProvider>
    </AuthProvider>
  </BrowserRouter>
);
