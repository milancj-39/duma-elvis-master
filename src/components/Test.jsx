import{Link, useNavigate} from 'react-router-dom'
import{useState} from 'react'
import axios from 'axios'


const Test = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState("")
    const navigate = useNavigate()

    const submit = async (e) => {
        // prevent the form default behaviour of reloading
    e.preventDefault()
    // updating the loading message
    setLoading("please wait as we log you in")
    // adding user input to the database
    try {
        const data = new FormData()
        data.append("email", email)
        data.append("password", password)
        const response = await axios.post("http://dumaelvis.alwaysdata.net/api/signin", data)
        setLoading("")
        if (response.data.user) {
            navigate("/")
            localStorage.setItem("user", JSON.stringify(response.data.user))
        }
        else{
            setError(response.data.Message)
        }
    } catch (error) {
        setLoading("")
        setError(error.response.data.message)
        console.log(error)
    }
    }
  return (
    <div className="row mt-4 justify-content-center">
      <div className="col-md-6 card shadow p-4 bg-dark text-light">
        <h2>Ⓢⓘⓖⓝ ⓘⓝ</h2>
        <form onSubmit={submit}>
          {loading}
          {error}

          <input type="email" placeholder='Enter your Email' className='form-control' value={email} onChange={(e) => setEmail(e.target.value)} required/><br />
          <input type="password" placeholder='Enter your password' className='form-control' value={password} onChange={(e) => setPassword(e.target.value)} required/><br />
          <button className='btn btn-primary w-100' type='submit'>
            Sign In
          </button>
          <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
        </form>
        </div>
    </div>
  )

}

export default Test
