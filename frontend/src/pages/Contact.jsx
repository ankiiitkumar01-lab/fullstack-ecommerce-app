import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'}/>
      </div>
      <div className='my-1o flex flex-col justify-center md:flex-row gap-10 mb-28'>
      <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt=''/>
      <div className='flex flex-col justify-center items-start gap-6'>
        <p className='font-semibold text-xl text-gray-600'>Our store</p>
        <p className='text-gray-500'>54790 Willim Station <br/>Suite 350,Washington</p>
        <p className='text-gray-500'>Tel:(415)555-0132 <br/> Email:admin@forever.com</p>
        <p className='font-semibold text-xl text-gray-600'> Careers at Forever</p>
        <p className='text-gray-500'>Learn more about our team and job openings</p>
        <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore More</button>
      </div>
      </div>
      <NewsletterBox/>
    </div>
  )
}

export default Contact