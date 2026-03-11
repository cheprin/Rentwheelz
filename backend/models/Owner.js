const mongoose = require("mongoose");

const OwnerSchema = new mongoose.Schema({

name:String,
phone:String,
address:String,
aadhar:String,
vehicleNo:String,
licenseNo:String,
status:String

});

module.exports = mongoose.model("Owner",OwnerSchema);