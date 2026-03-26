// server ko create karna ka  kam  app.js ka hai



const  express = require("express");


const app = express();
app.use(express.json());


const notes = []


app.post("/notes",(req,res) =>{
    notes.push(req.body)

    res.status(201).json({
        message:"notes is created sucessfully"
    })
    
})

app.get("/notes",(req,res) =>{

    res.status(200).json({
        message:"fetch notes data sucessfully",
        notes : notes
    })
})

app.delete("/notes/:index",(req,res) =>{

    const index =  req.params.index

    delete notes[ index ]

    res.status(200).json({
        message:"notes deleted!!"
    })
})

app.patch("/notes/:index",(req,res) =>{


    const index = req.params.index  //fetching index 
    const description = req.body.description  //fetching description 

    notes[index].description = description  // updated the description

    
    res.status(201).json({
        message:"notes is successfully updated"
    })
})

module.exports = app
