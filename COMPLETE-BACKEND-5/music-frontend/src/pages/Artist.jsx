import { useState } from "react"
import API from "../api/axios"

function Artist(){

const [title,setTitle] = useState("")
const [file,setFile] = useState(null)

const uploadMusic = async()=>{

const formData = new FormData()

formData.append("title",title)
formData.append("music",file)

await API.post("/music/upload",formData)

alert("Music Uploaded")
}

const createAlbum = async()=>{

await API.post("/music/album",{
title
})

alert("Album Created")

}

return(

<div className="p-10">

<h1 className="text-2xl font-bold mb-4">Upload Music</h1>

<input
placeholder="Title"
className="border p-2 mb-3"
onChange={(e)=>setTitle(e.target.value)}
/>

<input
type="file"
className="mb-3"
onChange={(e)=>setFile(e.target.files[0])}
/>

<button
onClick={uploadMusic}
className="bg-purple-500 text-white p-2 rounded"
>

Upload Music

</button>

<hr className="my-10"/>

<button
onClick={createAlbum}
className="bg-blue-500 text-white p-2 rounded"
>

Create Album

</button>

</div>

)

}

export default Artist