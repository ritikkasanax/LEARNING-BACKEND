// its use for creating a server

const express = require("express");
const noteModel = require("./models/note.model")


app = express();
app.use(express.json())

app.post("/notes", async (req,res) =>{
    const data = req.body // fetching data of title , description

    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message:"Note  created!!"
    })
})

app.get("/notes", async(req,res) =>{

   const notes =  await noteModel.find() // this empty []

   res.status(200).json({
    message:"fetching notes successfully!!",
    notes: notes
   })
})

app.delete("/notes/:id", async(req,res) =>{
     const id = req.params.id
     await noteModel.findOneAndDelete({
        _id: id
     })
     res.status(200).json({
    message:"notes successfully deleted!!"
   })
})

app.patch("/notes/:id",  async(req,res) =>{
  const id = req.params.id
  const description = req.body.description

  await noteModel.findOneAndUpdate({_id : id},{ description : description})

     res.status(200).json({
    message:"description  successfully updated!!"
   })
})
module.exports = app