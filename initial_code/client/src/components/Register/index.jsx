// Write your code here
import useState from "react" 
import "./index.css"
import { useNavigate ,link} from "react-router-dom"

const Register = () => {
    const navigate = useNavigate() 

    const [name,setName] =useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword]= useState("")


    const [loading, setLoading] = useState(false)
    const [error,setError]  = useState("")
    const [success, setSuccess] =useState("")

    const handleNameChange = (event) => {
        setName(event.target.value)
    }
    const handleEmailChange = (event) => {
        setEmail(event.target.value)
    }
    const handlePassworsChange=(event) => {
        setPassword(event.target.value)
    }
    const handleSubmit = async (event) => {
        event.preventDefault() 
        setLoading(true)
        setError("")
        setSuccess("")

        const url = "http://localhost:5000/auth/register" 
        const userDetails = {name,eamil,password} 

        const options = {
            method : "POST",
            headers : {"content-type":"application/json"},
            body : JSON.stringify(userDetails)
        }
        try {
            const response = await fetch(url,options)
            let data 

            try {
                data = await response.json()
            }catch(e){
                data = {message : response.statusText || "no json response"}
            }
            if(response.ok){
                setSuccess("Registration successfull")
                setTimeout(() => {
                    navigate("/login",2000);
                })
            }else{
                setError(data.message || "Registration failed" || data.error)
            }
        }catch(error){
            setError(error.message || "Registration failed")
        }finally{
            setLoading(false)
        }
    }
    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
               <h2>Register</h2>
               {error && <p className="error-text">{error}</p>}
               {success && <p className="success-text">{success}</p>}

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={name}
                    onChange={handleNameChange}
                    required
                    />

                    <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={handleEmailChange}
                    required
                    />

                    <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={password}
                    onChange={handlePasswordChange}
                    required
                    />
                <button type="submit" disabled={Loading}>{loading ? "Registering...":"Register"}</button>
                <p>Already have an account? <link to="/login">Login</link></p>


            </form>
        </div>
    )
}
export default Register 