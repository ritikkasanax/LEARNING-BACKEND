import { useState } from "react"
import API from "../api/axios"

function Register(){

const [form,setForm] = useState({
username:"",
email:"",
password:"",
role:"user"
})

const handleChange = (e)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const register = async()=>{

await API.post("/auth/register",form)

alert("Registered Successfully")
}

return(

<div className="flex items-center justify-center h-screen">

<div className="bg-white p-8 shadow-lg rounded w-96">

<h2 className="text-2xl font-bold mb-4">Register</h2>

<input
name="username"
placeholder="Username"
className="border p-2 w-full mb-3"
onChange={handleChange}
/>

<input
name="email"
placeholder="Email"
className="border p-2 w-full mb-3"
onChange={handleChange}
/>

<input
name="password"
type="password"
placeholder="Password"
className="border p-2 w-full mb-3"
onChange={handleChange}
/>

<select
name="role"
className="border p-2 w-full mb-3"
onChange={handleChange}
>

<option value="user">User</option>
<option value="artist">Artist</option>

</select>

<button
onClick={register}
className="bg-blue-500 text-white w-full p-2 rounded"
>

Register

</button>

</div>

</div>

)

}

export default Register