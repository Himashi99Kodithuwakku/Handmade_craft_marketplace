import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Employee from "./models/employee.js";
import Admin from "./models/admin.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Create a new employee
app.post("/api/employees", async (req, res) => {
  try {
    const newEmployee = new Employee(req.body);
    await newEmployee.save(); // <-- this inserts into MongoDB
    res.status(201).json({ message: "Employee added successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new Admin
app.post("/api/admin", async (req, res) => {
  try {
    const newAdmin = new Admin(req.body);
    await newAdmin.save(); // <-- this inserts into MongoDB
    res.status(201).json({ message: "Admin added successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
