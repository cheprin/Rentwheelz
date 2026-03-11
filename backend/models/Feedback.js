const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({

user:String,
vehicle:String,
rating:String,
review:String

});

module.exports = mongoose.model("Feedback",FeedbackSchema);