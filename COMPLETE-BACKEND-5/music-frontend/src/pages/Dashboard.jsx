import { useEffect, useState } from "react"
import API from "../api/axios"

function Dashboard(){

const [musics,setMusics] = useState([])
const [albums,setAlbums] = useState([])

useEffect(()=>{
getMusics()
getAlbums()
},[])

const getMusics = async()=>{
const res = await API.get("/music")
setMusics(res.data)
}

const getAlbums = async()=>{
const res = await API.get("/music/albums")
setAlbums(res.data)
}

return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">Music</h1>

{musics.map(m=>(
<div key={m._id} className="border p-3 mb-2">
{m.title}
</div>
))}

<h1 className="text-3xl font-bold mt-10 mb-6">Albums</h1>

{albums.map(a=>(
<div key={a._id} className="border p-3 mb-2">
{a.title}
</div>
))}

</div>

)

}

export default Dashboard