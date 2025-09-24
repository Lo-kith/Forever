import React, { useContext, useState, useRef, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount } = useContext(ShopContext);
  const [showAdminPopup, setShowAdminPopup] = useState(false);
  const adminRef = useRef(null); // Ref for admin popup
  const navigate = useNavigate(); // For programmatic navigation
  const userRole = localStorage.getItem("userRole");

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (adminRef.current && !adminRef.current.contains(event.target)) {
        setShowAdminPopup(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("userRole");
    setShowAdminPopup(false);
    navigate("/login");
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white shadow flex items-center justify-between py-2 px-3 font-medium h-12">
      {/* Logo */}
      <Link to="/">
        <img src={assets.logo} alt="logo" className="w-32" />
      </Link>
      
      {/* Main Nav Links and Search */}
      <div className="flex items-center gap-6">
        <ul className="hidden sm:flex gap-6 text-gray-700">
          <NavLink to="/" className="flex flex-col items-center gap-1"><p>Home</p></NavLink>
          <NavLink to="/collections" className="flex flex-col items-center gap-1"><p>Collections</p></NavLink>
          <NavLink to="/about" className="flex flex-col items-center gap-1"><p>About</p></NavLink>
          <NavLink to="/contact" className="flex flex-col items-center gap-1"><p>Contact</p></NavLink>
        </ul>
        
        {/* Search Icon */}
        <img
          onClick={() => setShowSearch(true)}
          src={assets.search_icon}
          className="w-5 cursor-pointer"
          alt="Search"
        />
        
        {/* Admin Popup/Button */}
        {userRole === "admin" && (
          <div className="relative" ref={adminRef}>
            <button
              onClick={() => setShowAdminPopup(!showAdminPopup)}
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
            >
              Admin Options
            </button>
            {showAdminPopup && (
              <div className="absolute top-8 right-0 w-40 bg-white shadow-lg rounded p-2 flex flex-col gap-2">
                <Link
                  to="/products"
                  className="text-gray-700 hover:text-black"
                  onClick={() => setShowAdminPopup(false)}
                >
                  View Products
                </Link>
                <Link
                  to="/add-products"
                  className="text-gray-700 hover:text-black"
                  onClick={() => setShowAdminPopup(false)}
                >
                  Add Products
                </Link>
                <p
                  className="text-gray-700 hover:text-black cursor-pointer"
                  onClick={handleLogout}
                >
                  Logout
                </p>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Profile + Cart + Hamburger Menu */}
      <div className="flex items-center gap-6">
        {userRole ? (
          <button 
            onClick={handleLogout}
            className="text-gray-700 hover:text-black"
          >
            Logout
          </button>
        ) : (
          <Link to="/login">
            <img className="w-5 cursor-pointer" src={assets.profile_icon} alt="Profile" />
          </Link>
        )}
        
        <Link to="/cart" className="relative">
          <img src={assets.cart_icon} className="w-5" alt="Cart" />
          <p className="absolute -top-2 -right-2 w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[10px]">
            {getCartCount()}
          </p>
        </Link>
        
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          className="w-5 cursor-pointer sm:hidden"
          alt="Menu"
        />
      </div>
      
      {/* Mobile Sidebar */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all duration-300 sm:hidden ${
          visible ? "w-full" : "w-0"
        }`}
        style={{ zIndex: 60 }}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer"
          >
            <img className="h-4 rotate-180" src={assets.dropdown_icon} alt="Back" />
            <p>Back</p>
          </div>
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/">Home</NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/collections">Collections</NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/about">About</NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/contact">Contact</NavLink>
          
          {/* Admin options in mobile menu */}
          {userRole === "admin" && (
            <>
              <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/products">View Products</NavLink>
              <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/add-products">Add Products</NavLink>
            </>
          )}
          
          {/* Logout option in mobile menu */}
          {userRole && (
            <div 
              onClick={() => {
                handleLogout();
                setVisible(false);
              }}
              className="py-2 pl-6 border cursor-pointer"
            >
              Logout
            </div>
          )}
        </div>
      </div>
    </div>
  );
}