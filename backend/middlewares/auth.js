import jwt from 'jsonwebtoken'
const createToken =(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET)
}
const authUser=async (req,res,next)=>{
    const{token}=req.headers;
    if(!token){
        return res.json({success:false,message:'Not Authorized loging Again'})
    }
    try{
        const token_decode=jwt.verify(token,process.env.JWT_SECRET)
         req.body.userId=token_decode.id
        next()
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}
export default authUser;