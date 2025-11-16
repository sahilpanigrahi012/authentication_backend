const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const authRoutes=require("./routes/auth");

const app=express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/authdemo");

app.use("/api/auth",authRoutes);

app.listen(5000,()=>console.log("Auth server running"));