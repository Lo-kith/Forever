import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

   
    <div className='text-2xl text-center pt-8 border-t'>
      <Title text1={'ABOUT'} text2={'US'}/>
       </div>
       <div className='my-10 flex flex-col md:flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img}/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>At Forever, we believe fashion is timeless. Our mission is simple: to provide affordable, stylish, and high-quality clothing that helps you express your true self. Whether it’s casual wear, party fits, or seasonal trends – we’ve got something for everyone.
✨ Forever isn’t just clothing, it’s a lifestyle.</p>
        <p>At Forever, fashion is more than trends – it’s about confidence, comfort, and self-expression. 🌟
We design and curate collections that blend quality, affordability, and style so you can look good and feel even better. From everyday wear to special occasions, our outfits are made to keep you shining today, tomorrow, and forever. ✨</p>
<b className='text-gray-800'>Our Mission</b>
<p>“To make fashion timeless by offering stylish, affordable, and comfortable clothing that empowers everyone to express their true self.”

“To bring trends and essentials together, creating fashion that feels good, looks good, and lasts forever.”

“To inspire confidence through clothing by blending quality, comfort, and modern style for every generation.”

“To redefine everyday fashion with collections that are accessible, sustainable, and always on-trend.”

“To be more than a clothing store – to become a lifestyle brand that connects people through fashion.”</p>

        </div>

       </div>
       <div className='text-4xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>

       </div>
       <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600 '>We use carefully selected fabrics to ensure comfort and durability.Every product goes through a strict quality check before reaching you.Our stitching, fit, and finishing are designed to give you a premium feel at affordable prices.We believe in sustainable fashion, making sure our clothes are both stylish and responsibly made.✨ With Forever, you don’t just buy clothes – you invest in fashion that lasts.</p>

        </div>
         <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600 ' >At Forever, we make fashion shopping effortless. From easy online browsing to secure payments and fast doorstep delivery, every step is designed for your comfort. With simple return policies and 24/7 support, we ensure your shopping experience is as smooth as your style. ✨.</p>

        </div>
         <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600 '>At Forever, our customers come first. We’re here to make your shopping experience smooth, enjoyable, and worry-free. From helping you choose the right outfit to assisting with orders, returns, or styling tips, our friendly support team is always just a message away. With quick responses and a customer-first approach, we ensure you feel valued every step of the way.</p>

        </div>

       </div>
       <NewsletterBox/>

    </div>
  )
}

export default About
