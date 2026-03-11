const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({

user:String,
vehicle:String,
start:String,
end:String,
status:String,
amount:Number

});

module.exports = mongoose.model("Booking",BookingSchema);