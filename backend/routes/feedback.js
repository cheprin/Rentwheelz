const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

router.get("/", async(req,res)=>{
const feedback = await Feedback.find();
res.json(feedback);
});

router.post("/", async(req,res)=>{
const fb = new Feedback(req.body);
await fb.save();
res.json(fb);
});

module.exports = router;