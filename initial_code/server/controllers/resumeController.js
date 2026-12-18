// Write your code here
import {parseResume} from "../utils/resumeParser.js"
import { extractKeywords } from "../utils/keywordExtractor.js"
import { calculateATSScore } from "../utils/atsScore.js"
import { analyzeWithGemini } from "../utils/aiAnalyzer.js"

export const uploadResume  = async (req,res) => {
    try{
        if(!req.file){
            return res.status(400).json({message:"No file uploaded"})
        }
        const uint8Array = new Uint8Array(req.file.buffer)

        const text = await parseResume(uint8Array)

        if(!text || text.trim().length === 0){
            return res.status(400).json({message:"Failed to extract text from resume"})

        }
        console.log("Resume parsed ,length ",text.length)

        res.json({
            succes:true,
            preview:text.substring(0,500),
            text
        })
    }catch(error){
        console.error("Upload Resume Error:", error);
        res.status(500).json({ error: error.message });
    }
}


export const analayzeResume = async (req,res)=>{
    try{
        const {resumeText,jobDescription} = req.body 

        if (!resumeText || !jobDescription){
            return res.status(400).json([{error:"Missing of resume text and"}])
        }
        const jdKeyword = extractKeywords(jobDescription)
        const resumeKeywords = extractKeywords(resumeText)

        const score = calculateATSScore(jdKeyword,resumeKeywords)

        console.log("ats score",score)

        const suggesations = await analyzeWithGemini(resumeText,jobDescription)

        res.json({
            success:true,
            score,
            suggestions
        })

    }catch(err){
        console.error("Analyze Resume Error:", err);
        res.status(500).json({ error: err.message });
    }
}