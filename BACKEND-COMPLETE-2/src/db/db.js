const mongoose = require("mongoose");


async function connetDB(){
    await mongoose.connect("mongodb+srv://backend:6BqrCS9hmU51yjmM@complete-backend.finkkit.mongodb.net/halley")

    console.log("connectted to DB");
    
}

module.exports = connetDB