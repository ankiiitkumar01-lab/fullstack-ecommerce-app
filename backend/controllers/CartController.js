import { response } from "express";
import userModel from "../models/userModel.js";

const addTocart=async(req,res)=>{
    try{
        const{userId,itemId,size}=req.body;
        console.log("userId:", userId);
        const userData=await userModel.findById(userId);
        let cartData=await userData.cartData;
        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size]+=1
            }
            else{
                cartData[itemId][size]=1
            }
        }else{
            cartData[itemId]={}
            cartData[itemId][size]=1
        }
        await userModel.findByIdAndUpdate(userId,{cartData});
        res.json({success:true,message:"item Added"})


    }catch(error){
        console.log(error)
        res.json({success:false,message:error.message})

    }

}
const updateCart=async(req,res)=>{
    try{
        const{userId,itemId,size,quantity}=req.body
        const userData=await userModel.findById(userId)
        let cartData=await userData.cartData;
        cartData[itemId][size]=quantity
        await userModel.findByIdAndUpdate(userId,{cartData})
        res.json({success:true,message:"cart updated"})
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }

}
const getUserCart=async(req,res)=>{
    try{
        const{userId}=req.body
        console.log(userId);
        const userData=await userModel.findById(userId)
        let cartData=await userData.cartData;
        res.json({success:true,cartData})
        }
        catch(error){
            console.log(error)
            res.json({success:false,message:error.message})
        

}}
export{addTocart,updateCart,getUserCart}