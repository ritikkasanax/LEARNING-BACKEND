import { useState } from "react"
import API from "../api/axios"
import { useNavigate } from "react-router-dom"

function Login(){

const navigate = useNavigate()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const login = async()=>{

const res = await API.post("/auth/login",{
email,
password
})

localStorage.setItem("token",res.data.token)
localStorage.setItem("role",res.data.role)

if(res.data.role === "artist"){
navigate("/artist")
}else{
navigate("/dashboard")
}

}

return(

<div className="flex items-center justify-center h-screen">

<div className="bg-white p-8 shadow-lg rounded w-96">

<h2 className="text-2xl font-bold mb-4">Login</h2>

<input
placeholder="Email"
className="border p-2 w-full mb-3"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="border p-2 w-full mb-3"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={login}
className="bg-green-500 text-white w-full p-2 rounded"
>

Login

</button>

</div>

</div>

)

}

export default Login