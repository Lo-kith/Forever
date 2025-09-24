import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod')
  const { navigate } = useContext(ShopContext)

  // 🎆 Burst state
  const [showBurst, setShowBurst] = useState(false)

  const handlePlaceOrder = () => {
    // trigger burst
    setShowBurst(true)
    // little delay so users can see the effect, then navigate
    setTimeout(() => {
      setShowBurst(false)
      navigate('/orders')
    }, 1200)
  }

  // precompute particle positions
  const particles = Array.from({ length: 14 }).map((_, i) => {
    const angle = (i / 14) * Math.PI * 2
    const radius = 80 // px
    const tx = `calc(-50% + ${Math.cos(angle) * radius}px)`
    const ty = `calc(-50% + ${Math.sin(angle) * radius}px)`
    return { tx, ty, delay: `${i * 10}ms` }
  })

  return (
    <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-top'>
      {/* left side */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>

        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='First name' />
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Last name' />
        </div>

        <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='email' placeholder='Email Address' />
        <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Street' />

        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='City' />
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='State' />
        </div>

        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='number' placeholder='Zipcode' />
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Country' />
        </div>

        <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='number' placeholder='Phone' />
      </div>

      {/* right side */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />

          <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={() => setMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-500' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.stripe_logo} />
            </div>

            <div onClick={() => setMethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-500' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.razorpay_logo} />
            </div>

            <div onClick={() => setMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-500' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>

          {/* Button + burst wrapper */}
          <div className='w-full text-end mt-8'>
            <div className='relative inline-block'>
              <button
                onClick={handlePlaceOrder}
                className='bg-black text-white px-6 py-3 text-sm rounded-md active:scale-[0.98] transition'
              >
                PLACE ORDER
              </button>

              {/* Confetti Burst */}
              {showBurst && (
                <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
                  {particles.map((p, idx) => (
                    <span
                      key={idx}
                      className='burst-particle'
                      style={{
                        // final landing points (from button center)
                        ['--tx']: p.tx,
                        ['--ty']: p.ty,
                        animationDelay: p.delay
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CSS for the burst effect */}
      <style>{`
        .burst-particle {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 10px;
          height: 10px;
          border-radius: 9999px;
          background: radial-gradient(circle, white 30%, currentColor 31%);
          transform: translate(-50%, -50%) scale(0.4);
          opacity: 0.95;
          animation: burst-move 700ms ease-out forwards, burst-fade 900ms ease-out forwards;
        }
        /* random-ish color cycle */
        .burst-particle:nth-child(4n + 1) { color: #22c55e; }  /* green */
        .burst-particle:nth-child(4n + 2) { color: #3b82f6; }  /* blue */
        .burst-particle:nth-child(4n + 3) { color: #f59e0b; }  /* amber */
        .burst-particle:nth-child(4n + 4) { color: #ef4444; }  /* red   */

        @keyframes burst-move {
          0%   { transform: translate(-50%, -50%) scale(0.4); }
          80%  { transform: translate(var(--tx), var(--ty)) scale(1); }
          100% { transform: translate(var(--tx), var(--ty)) scale(0.9); }
        }
        @keyframes burst-fade {
          0%   { opacity: 0.95; filter: drop-shadow(0 0 6px rgba(0,0,0,0.15)); }
          100% { opacity: 0;    filter: drop-shadow(0 0 0 rgba(0,0,0,0)); }
        }
      `}</style>
    </div>
  )
}

export default PlaceOrder
