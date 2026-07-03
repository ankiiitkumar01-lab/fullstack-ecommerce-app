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
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=''/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus architecto molestiae, error eveniet quisquam quae quas soluta alias perferendis? Quasi nobis illum aut in modi harum commodi vero optio a?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis enim vero hic odit aliquam et at quia vitae illo pariatur, quo architecto nam reiciendis omnis itaque dolor voluptatum! Rem, odit!</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti corrupti suscipit sunt fuga minus quia accusamus corporis ad ipsum neque molestias quasi numquam sapiente minima, recusandae sed officiis in maiores!</p>
        </div>
      </div>
      <div className='text-4xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>

      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quslity Assurance</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates quia consectetur cum asperiores nesciunt qui provident repudiandae corporis? Consequuntur vel dolores nemo! Asperiores eos adipisci doloribus nobis molestias odio magnam.</p>
        </div>
         <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quslity Assurance</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates quia consectetur cum asperiores nesciunt qui provident repudiandae corporis? Consequuntur vel dolores nemo! Asperiores eos adipisci doloribus nobis molestias odio magnam.</p>
        </div>
         <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quslity Assurance</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates quia consectetur cum asperiores nesciunt qui provident repudiandae corporis? Consequuntur vel dolores nemo! Asperiores eos adipisci doloribus nobis molestias odio magnam.</p>
        </div>

      </div>
      <NewsletterBox/>

    </div>
  )
}

export default About