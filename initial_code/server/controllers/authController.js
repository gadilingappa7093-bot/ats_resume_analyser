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