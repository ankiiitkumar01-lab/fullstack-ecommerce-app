import express from 'express'
import authUser from '../middlewares/auth.js';
import { addTocart,updateCart,getUserCart} from '../controllers/CartController.js'
const cartRouter=express.Router();
cartRouter.post('/get',authUser,getUserCart)
cartRouter.post('/add',authUser,addTocart)
cartRouter.post('/update',authUser,updateCart)
export default cartRouter