require("dotenv").config();
const express = require("express");
const app=express();
const path=require("path");
const connectDB=require("./config/db");
connectDB();
const authRoutes = require("./routes/auth.routes");
const session = require("express-session");
const isAdmin = require("../PROJECT/middleware/isAdmin");
const Car = require("./models/car.model");
const adminRoutes = require("./routes/admin.routes");
const carRoutes = require("./routes/car.routes");
const bookingRoutes = require("./routes/booking.routes");
const chatRoutes = require("./routes/chat.routes");




//MIDDLEWARE

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set("view engine","ejs");
app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: true
}));

app.use((req, res, next) => {
    res.locals.user = req.session.user;
    next();
});

//ROUTES

app.use("/", authRoutes);
app.use("/", adminRoutes);
app.use("/", carRoutes);
app.use("/", bookingRoutes);
app.use(chatRoutes);
app.get(`/admin`,isAdmin,(req,res)=>{
    res.render("admin/dashboard");
});



app.get("/",(req,res)=>{
    res.render("home");  
});




app.listen("3000",()=>{
    console.log("server started");
});