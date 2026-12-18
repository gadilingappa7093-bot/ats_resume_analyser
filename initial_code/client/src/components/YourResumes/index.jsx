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

             // STEP 2: Analyze Resume (after successful upload)
        const rawData = {
            resumeText: data.text,
            jobDescription:
            "Junior Full Stack Developer. We are looking for a motivated entry-level Full Stack Developer to join our engineering team. You will work on building and maintaining web applications using modern technologies. Requirements: Bachelor's degree in Computer Science or related field. Proficiency in HTML, CSS, JavaScript, and React. Experience with Node.js, Express, and REST APIs. Familiarity with MongoDB or any NoSQL database. Understanding of Git and version control. Strong problem-solving skills and attention to detail. Good communication and teamwork abilities. Nice to Have: Experience with TypeScript, Redux, or Next.js. Exposure to cloud platforms like AWS or Azure. Knowledge of CI/CD pipelines and Docker. Responsibilities: Develop and maintain responsive web applications. Build RESTful APIs and integrate with frontend components. Write clean, maintainable, and well-documented code. Collaborate with designers, product managers, and senior developers. Participate in code reviews and contribute to team best practices. Debug and resolve technical issues across the full stack.",
        };

        const analyzeResponse = await fetch(
            "http://localhost:5000/resume/analyze",
            {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(rawData),
            }
        );

        if (!analyzeResponse.ok) {
            const errorText = await analyzeResponse.text();
            throw new Error(errorText || "Resume analysis failed.");
        }
        const analyzeData = await analyzeResponse.json();
        setAnalysisResult(analyzeData);
        setShowModal(true);

        } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong. Please try again.");
        } finally {
        setLoading(false);
        }
    };
    }
    
    

    