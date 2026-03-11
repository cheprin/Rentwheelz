const mongoose = require("mongoose");

const VehicleSchema = new mongoose.Schema({

model:String,
type:String,
owner:String,
mileage:String,
fuel:String,
price:Number,
docs:String,
status:String

});

module.exports = mongoose.model("Vehicle",VehicleSchema);