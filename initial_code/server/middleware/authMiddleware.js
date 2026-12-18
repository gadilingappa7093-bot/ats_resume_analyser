// Write your code here
import jwt from "jsonwebtoken"

export default function (req,res,next){
    const token = req.headers.authorization?.split(" ")[1]
    if(!token) return res.status(401).json({message:"no token provided"})
    
    try{
        req.user = jwt.verify(token, process.env.JWT_SECRET) 
        next()
    }catch(error){
        res.status(401).json({error:"invalid tokens"})
    }
}