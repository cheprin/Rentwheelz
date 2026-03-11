const express = require("express");
const router = express.Router();
const User = require("../models/User");


// REGISTER
router.post("/register", async (req,res)=>{

const user = new User(req.body);

await user.save();

res.json({message:"User registered"});

});


// LOGIN
router.post("/login", async (req,res)=>{

const {username,password,role} = req.body;

const user = await User.findOne({username,password,role});

if(!user){
return res.status(401).json({message:"Invalid login"});
}

res.json(user);

});

module.exports = router;