import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import Navbar from '../components/Navbar'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'
import SearchBar from '../components/SearchBar'
import Product from './Product'
import About from './About'
import Title from '../components/Title'



export default function Home() {
  return (
    <div>
       <Navbar/>
        <SearchBar/>
      <Hero/>
      <LatestCollection/>
      <BestSeller/>
      <OurPolicy/>
      <NewsletterBox/>
      <Title/>
      <Product/>
     


      
   
     
    
    </div>
  )
}
