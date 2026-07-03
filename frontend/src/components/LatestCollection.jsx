import { useContext, useEffect, useState } from "react"
import React from 'react'
import { ShopContext } from "../context/ShopContext"
import Title from'./Title';
import ProductItem from "./ProductItem";
const LatestCollection = () => {
    const{products}=useContext(ShopContext);
    const [latestProducts,setLatestProducts]=useState([]);
        useEffect(()=>{
        setLatestProducts(products.slice(0,10));
    },[products])
  return (
    <div className="my-10">
        <div className="text-center py-8 text-3x1">
            <Title text1={'LATEST'} text2={'COLLECTION'}/>
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni molestias, magnam ex aliquam, voluptatem ipsum non nam ad cumque dicta esse, labore sequi sunt voluptate architecto ducimus quo debitis repudiandae!</p>
            </div> 
            <div className="flex justify-center">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 gap-y-6 " >
                {latestProducts.map((item,index)=>(
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
                ))}</div> 
                </div>
            </div>
  )
}

export default LatestCollection