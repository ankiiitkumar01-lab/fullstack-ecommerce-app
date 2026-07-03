import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from "./ProductItem";


const BestsSeller = () => {
    const{products}=useContext(ShopContext);
    const[bestseller,setBestseller]=useState([]);
    useEffect(()=>{
        const bestProduct = products.filter((item) => item.bestseller);
    setBestseller(bestProduct.slice(0,5))
        
    },[products])
    
  return (
    <div className="my-10">
        <div className="text-center py-8 text-3x1">
            <Title text1={'BEST'} text2={'SELLER'}/>
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni molestias, magnam ex aliquam, voluptatem ipsum non nam ad cumque dicta esse, labore sequi sunt voluptate architecto ducimus quo debitis repudiandae!</p>
            </div> 
            <div className="flex justify-center">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 gap-y-6 " >
                {bestseller.map((item,index)=>(
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
                ))}</div> 
                </div>
            </div>
  )
}

export default BestsSeller;