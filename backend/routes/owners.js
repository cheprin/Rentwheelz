const express = require("express");
const router = express.Router();
const Owner = require("../models/Owner");

router.get("/", async(req,res)=>{
const owners = await Owner.find();
res.json(owners);
});

router.post("/", async(req,res)=>{
const owner = new Owner(req.body);
await owner.save();
res.json(owner);
});

router.delete("/:id", async(req,res)=>{
await Owner.findByIdAndDelete(req.params.id);
res.json({message:"Deleted"});
});

module.exports = router;