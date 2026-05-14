const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    car: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Car"
    },
    pickupLocation: String,
    dropLocation: String,
    pickupDate: Date,
    returnDate: Date,
    totalPrice: Number,
    status: {
        type: String,
        default: "pending"
    }
});

module.exports = mongoose.model("Booking", bookingSchema);