import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import ProductItem from '../components/ProductItem';
import Title from '../components/Title';

const ViewProducts = () => {
  const { products } = useContext(ShopContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false); // products already in context
  }, [products]);

  if (loading) return <p className="text-center py-16">Loading products...</p>;

  return (
    <div className="max-w-7xl mx-auto py-10">
      <div className="text-center mb-8">
        <Title text1="ALL" text2="PRODUCTS" />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Browse our complete collection of products
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
        {products.length > 0 ? (
          products.map((item) => (
            <div key={item._id || item.id || `${item.name}-${Math.random()}`} className="relative">
              <ProductItem
                name={item.name || item.title || 'Product'}
                id={item._id || item.id || ''}
                price={item.price ?? item.amount ?? 0}
                image={Array.isArray(item.images) ? item.images : item.image}
              />
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default ViewProducts;
