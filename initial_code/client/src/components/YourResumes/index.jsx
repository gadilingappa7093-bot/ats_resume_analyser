// Write your code here
import React, {usestate} from "react"
import "./index.css"

const YourResumes = () => {
    const [selectedFile, setSelectedFile] = useState(null) 
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [analysisResult, setAnalysisResult] = useState(null)
    const [showModal, setShowModal] = useState(false)

    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0])
        setError("")

    }
    const handleUploadAnalysis = async () => {
        if(!selectedFile){
            setError("please select a file to upload")
            return ;
        }
    
    const token = loacalStorage.getItem("token")

    if(!token){
        setError("user not authenticated")
        return  
    }
    const formData  = new FormData()
    formData.append("resume",selectedFile)

    try{
        setLoading(true)
        setError("")

        const uploadReponse = await fetch("http://localhost:5000/resume/upload",{
            method:"POST",
            headers:{
                Authorization:`Bearer ${token}`
            },
            body:formData
        })
        if(!uploadResponse.ok){
            const errorText = await uploadResponse.text()
            throw new Error(`Upload failed: ${errorText}`)
        }
        const data = await uploadResponse.json()
    }catch(error){
        console.error("Upload and analysis error:",error)
    }}
}