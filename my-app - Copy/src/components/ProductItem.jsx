// ProductItem.jsx
import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({ id, _id, image, name, price }) => {
  const { currency } = useContext(ShopContext);
  const finalId = id ?? _id; // prefer id, fallback to _id

  console.log('ProductItem linking to id =>', finalId, 'name =>', name);

  return (
    <Link
      className='text-gray-700 cursor-pointer'
      to={finalId ? `/product/${finalId}` : '#'}
      aria-disabled={!finalId}
    >
      <div className='overflow-hidden'>
        <img
          className='hover:scale-110 transition-transform duration-300 ease-in-out w-full'
          src={image?.[0] ?? ''}
          alt={name}
          loading='lazy'
        />
      </div>
      <p className='pt-3 pb-1 text-sm'>{name}</p>
      <p className='text-sm font-medium'>{currency}{price}</p>
    </Link>
  );
};

export default ProductItem;
