import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {
  const {
    search,
    setSearch,
    showSearch,
    setShowSearch,
    products
  } = useContext(ShopContext);

  const location = useLocation();
  const [visible, setVisible] = useState(false);

  // Show search bar if showSearch is true
  useEffect(() => {
    if (showSearch) setVisible(true);
    else setVisible(false);
  }, [showSearch, location]);

  // Filter products by name (case-insensitive)
  const filteredProducts = Array.isArray(products)
    ? products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  // Close search and clear input
  const closeSearch = () => {
    setShowSearch(false);
    setSearch('');
  };

  if (!visible) return null;

  return (
    <div className='fixed top-16 left-0 right-0 z-40 border-b bg-gray-50 text-center px-3 py-4'>
      <div className='inline-flex items-center justify-center border border-gray-400 rounded-full px-5 py-2 w-full max-w-xl mx-auto'>
        <input
          type='search'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search products...'
          className='flex-grow bg-transparent outline-none text-sm'
        />
        <img className='w-5 cursor-pointer' src={assets.search_icon} alt="Search" />
        <img
          onClick={closeSearch}
          className='w-5 cursor-pointer ml-3'
          src={assets.cross_icon}
          alt="Close"
        />
      </div>

      {search && (
        <div className='mt-3 bg-white border rounded max-w-xl mx-auto overflow-auto max-h-64'>
          {filteredProducts.length > 0 ? (
            <ul>
              {filteredProducts.map(product => (
                <li
                  key={product._id || product.id}
                  className='flex items-center gap-3 p-2 border-b last:border-b-0 cursor-pointer hover:bg-gray-100'
                >
                  <img
                    src={(product.images && product.images[0]) || product.image}
                    alt={product.name}
                    className='w-10 h-10 object-cover rounded'
                  />
                  <div className='flex flex-col text-left'>
                    <span className='text-sm font-medium'>{product.name}</span>
                    <span className='text-xs text-gray-500'>${product.price}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className='p-3 text-gray-500'>No products found.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
