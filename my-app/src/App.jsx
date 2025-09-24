// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './Pages/Home';
import Collections from './Pages/Collections';
import Product from './Pages/Product';
import SearchBar from './components/SearchBar';
import Cart from './Pages/Cart';
import PlaceOrder from './Pages/PlaceOrder';
import Order from './Pages/Order';
import Login from './Pages/Login';
import About from './Pages/About';
import Contact from './Pages/Contact';
import ViewProducts from './Pages/ViewProducts';
import EditProduct from './Pages/EditProduct';
import AddProduct from './Pages/AddProducts';
import { AuthProvider } from './context/AuthContext';

const App = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      <Navbar />
      <main className="pt-[88px]">
        <SearchBar />
        <AuthProvider>

  
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path='/place-order' element={<PlaceOrder/>}/>
          <Route path='/orders' element={<Order/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path="/products" element={<ViewProducts />} />
          <Route path="/add-products" element={<AddProduct />} />
          <Route path="/edit-product/:id" element={<EditProduct />} />
        </Routes>
              </AuthProvider>
      </main>
      <Footer />
    </div>
  );
};

export default App;
