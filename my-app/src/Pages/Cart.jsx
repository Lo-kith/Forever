import React, { useContext, useEffect, useMemo, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  // Use cartData directly from context
  const { products = [], currency = '', cartData = [], updateQuantity: ctxUpdateQty, removeFromCart: ctxRemove } = useContext(ShopContext);

  const auth = useAuth() ?? {};
  const authLoading = auth.loading ?? false;
  const userId = auth?.user?.id ?? auth?.user?._id ?? null;
  const token = auth?.token ?? null;

  const navigate = useNavigate();

  // Loading state now only depends on the auth context
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If auth provider is still loading, wait
    if (authLoading) return;

    // Once auth is resolved, we're ready to show the cart (either user or guest)
    setLoading(false);
  }, [authLoading]);

  // Resolve product object from item
  const resolveProduct = (item) => {
    if (!item) return null;
    if (item.product && typeof item.product === 'object') return item.product;

    const pid = item.productId ?? item.product?._id ?? item.product?.id ?? null;
    if (!pid) return null;

    if (typeof pid === 'object') return pid;

    const found = Array.isArray(products)
      ? products.find(p => String(p._id) === String(pid) || String(p.id) === String(pid))
      : null;

    if (!found && item.productSnapshot) return item.productSnapshot;

    return found ?? null;
  };

  const getUnitPrice = (product, size) => {
    if (!product) return 0;
    if (typeof product.price === 'number') return product.price;
    if (product.price && typeof product.price === 'object') {
      return product.price[size] ?? product.price.default ?? 0;
    }
    if (product.prices && typeof product.prices === 'object') {
      return product.prices[size] ?? product.prices.default ?? 0;
    }
    if (Array.isArray(product.variants)) {
      const v = product.variants.find(v => v.size === size || v._id === size || v.id === size);
      if (v) return v.price ?? v.unitPrice ?? 0;
    }
    return product.pricePerUnit ?? product.cost ?? 0;
  };

  const cartTotal = useMemo(() => {
    return (cartData || []).reduce((sum, item) => {
      const product = resolveProduct(item) ?? {};
      const unit = getUnitPrice(product, item.size);
      return sum + unit * (item.quantity ?? 0);
    }, 0);
  }, [cartData, products]);

  const updateQuantity = async (cartItemId, newQty) => {
    if (ctxUpdateQty) {
      return ctxUpdateQty(cartItemId, newQty);
    }
    console.error("updateQuantity function not provided by context");
  };

  const removeFromCart = async (cartItemId) => {
    if (ctxRemove) {
      return ctxRemove(cartItemId);
    }
    console.error("removeFromCart function not provided by context");
  };

  if (authLoading || loading) {
    return <p className="text-center py-16">Loading cart...</p>;
  }

  return (
    <div className="border-t pt-14">
      <div className="text-2xl mb-3">
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div>
        {(!cartData || cartData.length === 0) && (
          <p className="text-sm text-gray-600">Your cart is empty.</p>
        )}

        {(cartData || []).map((item) => {
          const productData = resolveProduct(item);

          if (!productData) {
            return (
              <div key={item._id ?? item.id} className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.8fr_0.8fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4">
                <div className="flex items-start gap-6">
                  <img className="w-16 sm:w-20 object-cover" src={assets.default_product_image} alt="product placeholder" />
                  <div>
                    <p className="text-xs sm:text-lg font-medium">Product not available</p>
                    <p className="text-xs text-gray-500">Size: {item.size ?? '-'}</p>
                  </div>
                </div>
                <div className="text-sm sm:text-base flex items-center gap-2">
                  <button onClick={() => updateQuantity(item._id ?? item.id, Math.max((item.quantity ?? 1) - 1, 1))} className="px-2 border rounded">-</button>
                  <span>{item.quantity ?? 1}</span>
                  <button onClick={() => updateQuantity(item._id ?? item.id, (item.quantity ?? 1) + 1)} className="px-2 border rounded">+</button>
                </div>
                <div className="text-sm sm:text-base text-right">
                  <div>{currency}0.00</div>
                  <div className="text-xs text-gray-500 flex items-center justify-end">({currency}0.00)
                    <img onClick={() => removeFromCart(item._id ?? item.id)} className="w-4 ml-2 sm:w-4 cursor-pointer" src={assets.bin_icon} alt="Remove" />
                  </div>
                </div>
              </div>
            );
          }

          const unitPrice = getUnitPrice(productData, item.size);
          const itemTotal = unitPrice * (item.quantity ?? 0);
          const imageSrc = productData?.image?.[0] ?? (Array.isArray(productData?.images) ? productData.images[0] : null) ?? assets.default_product_image;

          return (
            <div key={item._id ?? item.id} className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.8fr_0.8fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4">
              <div className="flex items-start gap-6">
                <img className="w-16 sm:w-20 object-cover" src={imageSrc} alt={productData?.name ?? 'product'} />
                <div>
                  <p className="text-xs sm:text-lg font-medium">{productData.name}</p>
                  <p className="text-xs text-gray-500">Size: {item.size ?? '-'}</p>
                </div>
              </div>
              <div className="text-sm sm:text-base flex items-center gap-2">
                <button onClick={() => updateQuantity(item._id ?? item.id, Math.max((item.quantity ?? 1) - 1, 1))} className="px-2 border rounded">-</button>
                <span>{item.quantity ?? 1}</span>
                <button onClick={() => updateQuantity(item._id ?? item.id, (item.quantity ?? 1) + 1)} className="px-2 border rounded">+</button>
              </div>
              <div className="text-sm sm:text-base text-right">
                <div>{currency}{(unitPrice ?? 0).toFixed(2)}</div>
                <div className="text-xs text-gray-500 flex items-center justify-end">({currency}{(itemTotal ?? 0).toFixed(2)})
                  <img onClick={() => removeFromCart(item._id ?? item.id)} className="w-4 ml-2 sm:w-4 cursor-pointer" src={assets.bin_icon} alt="Remove" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <CartTotal total={cartTotal} />
          <div className="w-full text-end">
            <button onClick={() => navigate('/place-order')} className="bg-black text-white text-sm my-8 px-8 py-3" disabled={!cartData || cartData.length === 0}>
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;