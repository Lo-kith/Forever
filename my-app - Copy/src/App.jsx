// src/App.jsx
import React from 'react';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Home from './Pages/Home';
import Collections from './Pages/Collections';
import Product from './Pages/Product';
import SearchBar from './components/SearchBar';
import Cart from './Pages/Cart'; // make sure this file exists — example provided earlier
import PlaceOrder from './Pages/PlaceOrder';
import Order from './Pages/Order'
import Login from './Pages/Login'
import About from './Pages/About';
import Contact from './Pages/Contact';
import Products from './Pages/Products';
import EditProduct from './Pages/EditProduct';
import AddProduct from './Pages/AddProducts'

const App = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      {/* Navbar should be rendered before Routes so it loads for all pages */}
      <Navbar />

      {/* If Navbar is fixed, add top padding so content isn't hidden under it */}
      <main className="pt-[88px]"> {/* adjust 88px to match your navbar height */}
        <SearchBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
         <Route path='/place-order' element={<PlaceOrder/>}/>
          <Route path='/orders' element={<Order/>}/>
          {/* <Route path='/login' element={<Login/>}/> */}
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path="/products" element={<Products />} />
        <Route path="/add-products" element={<AddProduct />} />
               <Route path="/edit-product/:id" element={<EditProduct />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
