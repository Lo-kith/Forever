import React from 'react'

const NewsletterBox = () => {
    const onSubmitHandler=()=>{
        event.preventDefault();

    }
  return (
    <div className='text-center'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off </p>
        <p className='text-gray-400 mt-3'>
             Stay in the loop with our latest drops, special offers, and style tips — 
  straight to your inbox. Join our community of trend-lovers and never miss out 
  on what’s new. Your next favorite find is just an email away!
        </p>
        <form  onSubmit={onSubmitHandler} className='w-full sm:1/2 flex item-center gap-3 mx-auto my-6 border pl-2'>
            <input className='w-full sm:flex-1 outline-none' type='email' placeholder='Enter your email' required/>
            <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
        </form>
      
    </div>
  )
}

export default NewsletterBox
