// for  the connection to database

const mongoose = require("mongoose");


async function connectDB (){
    try{
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Database connected sucessfully");
        
    }
     catch(err){
        console.log("Database connection  error:", err);
        
    }
}

module.exports = connectDB