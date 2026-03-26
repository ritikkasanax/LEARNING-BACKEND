const express = require("express");


const router = express.Router();
const jwt = require("jsonwebtoken");


router.post("/create",(req,res)=>{

    const token = req.cookies.token

    console.log(req.cookies);
    

    if(token){
        res.status(401).json({
            message:"unauthorised!!"
        })
    }

    try{
         jwt.verify(token,process.env.JWT_SECRET)
    }catch(err){
      res.status(401).json({
        message:"token is invalid!!"
      })
    }

    res.status(200).json({
        message :"post is created sucessfully!!"
    })
    
})


module.exports = router