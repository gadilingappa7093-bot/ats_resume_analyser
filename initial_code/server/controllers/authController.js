// Write your code here
import User from "./models/User.js"
import jwt from "jsonwebtokens"

export const register = async (req, res) => {
    try { 
        const user = await User.create(req.body)
        res.json(user)
    }catch{ 
        res.status(400).json({error: error.message})
    }
    

}

export const login = async (req,res) => {
    const user = await User.findOne({email:req.body.email}) 
    if (!user || user.password !== req.body.password) {
        res.status(400).json({error : "Invalid credentials"})
    }
    const token = jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
    )
    res.json({token}) 
    
}