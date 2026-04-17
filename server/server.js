const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//importing user model
const User = require("./User");

const app = express();
app.use(express.json());
app.use(cors());

//mongodb+srv://admin4:6ymfbZ65Q8AwjZTJ@cluster0.wf2on5k.mongodb.net/docker
// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch((err) => console.log(err));

//API routes for create user
app.post("/api/users", async (req, res) => {
  try {
    const user = new User(req.body);
    const result = await user.save();
    res.status(201).json({message: "User created successfully", data: result});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//API route for get all users
app.get("/api/users", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({message: "Users retrieved successfully", data: users});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//listening to port 8000
app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
