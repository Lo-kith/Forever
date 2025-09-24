import React, { useContext, useEffect, useMemo, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CartTotal from '../components/CartTotal'

const Cart = () => {
  const { products = [], currency = '', cartItems = {} ,updateQuantity,navigate} = useContext(ShopContext)
  const [cartData, setCartData] = useState([])

  useEffect(() => {
    const tempData = []
    // expected shape: { productId: { size1: qty, size2: qty }, ... }
    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const qty = cartItems[productId][size]
        if (qty > 0) {
          tempData.push({ _id: productId, size, quantity: qty })
        }
      }
    }
    setCartData(tempData)
  }, [cartItems])

  // robust function to extract unit price from different possible product shapes
  const getUnitPrice = (product, size) => {
    if (!product) return 0
    // common simple case
    if (typeof product.price === 'number') return product.price
    // price stored as object keyed by size: { S: 299, M: 349, default: 399 }
    if (product.price && typeof product.price === 'object') {
      return product.price[size] ?? product.price.default ?? 0
    }
    // alternative key name 'prices'
    if (product.prices && typeof product.prices === 'object') {
      return product.prices[size] ?? product.prices.default ?? 0
    }
    // variants array: [{ size: 'S', price: 299 }, ...]
    if (Array.isArray(product.variants)) {
      const v = product.variants.find(v => v.size === size || v._id === size)
      if (v) return v.price ?? v.unitPrice ?? 0
    }
    // fallback common alternatives
    return product.pricePerUnit ?? product.cost ?? 0
  }

  const cartTotal = useMemo(() => {
    return cartData.reduce((sum, item) => {
      const product = products.find(p => p._id === item._id)
      const unit = getUnitPrice(product, item.size)
      return sum + unit * item.quantity
    }, 0)
  }, [cartData, products])

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div>
        {cartData.length === 0 && (
          <p className='text-sm text-gray-600'>Your cart is empty.</p>
        )}

        {cartData.map((item, index) => {
          const productData = products.find((product) => product._id === item._id)
          if (!productData) return null

          const unitPrice = getUnitPrice(productData, item.size)
          const itemTotal = unitPrice * item.quantity

          return (
            <div
              key={`${item._id}-${item.size}-${index}`}
              className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.8fr_0.8fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'
            >
              <div className='flex items-start gap-6'>
                <img
                  className='w-16 sm:w-20 object-cover'
                  src={productData?.image?.[0] ?? ''}
                  alt={productData?.name ?? 'product'}
                />
                <div>
                  <p className='text-xs sm:text-lg font-medium'>{productData.name}</p>
                  <p className='text-xs text-gray-500'>Size: {item.size}</p>
                </div>
              </div>

              <div onChange={(e)=>e.target.value==='' ||e.target.value==='0'? null :updateQuantity(item._id,item.size,Number(e.target.value)) } className='text-sm sm:text-base'>
                {item.quantity}
              </div>

              <div className='text-sm sm:text-base text-right'>
                <div>{currency}{unitPrice.toFixed(2)}</div>
                <div className='text-xs text-gray-500'>({currency}{itemTotal.toFixed(2)})
                   <img onClick={()=>updateQuantity(item._id,item.size,0)} className='w-4 mr-4 sm:w-4 cursor-pointer' src={assets.bin_icon}/>
                </div>
              </div>
            </div>
          )
        })}
           
      </div>
      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal/>
          <div className='w-full text-end'>
            <button onClick={()=>navigate('/place-order')}  className='bg-black text-white text-sm my-8 px-8 py-3'>PROCEED TO CHECKOUT</button>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Cart
