const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
    name: String,
    brand: String,
    price: Number,
    category: String,
    image: String
});

module.exports = mongoose.model("Car", carSchema);