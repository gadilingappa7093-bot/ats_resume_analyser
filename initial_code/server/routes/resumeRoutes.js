// Write your code here
import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import {upload} from "../middleware/upload.js"
import {uploadResume,analayzeResume} from "../controllers/resumeController.js"

const router = express.Router() 

router.post("/upload",authMiddleware,upload,uploadResume) 
router.post("/analyze",authMiddleware,analayzeResume)

export default router 