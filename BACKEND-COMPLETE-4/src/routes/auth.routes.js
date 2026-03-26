// for creating API

const express = require("express");
const authcontroller = require("../controllers/auth.controller");

const router = express.Router();

router.post("/register",authcontroller.registerUser, async (req,res) =>{

})


module.exports = router