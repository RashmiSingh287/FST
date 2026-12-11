
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Middleware to read HTML form data
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentsdb")
    .then(() => console.log("MongoDB connection successful"))
    .catch((err) => console.log("MongoDB Error:", err));

// Create Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    rollno: String,
    branch: String
});

// Create Student Model
const Student = mongoose.model('Student', studentSchema);

// Display HTML page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Receive form data and save in MongoDB
app.post("/submit", async (req, res) => {
    try {
        const student = new Student({
            name: req.body.name,
            email: req.body.email,
            rollno: req.body.rollno,
            branch: req.body.branch
        });

        await student.save();

        res.send(`
            <h2>Student Registered Successfully!</h2>
            <a href="/">Go Back</a>
        `);

    } catch (err) {
        console.log(err);
        res.status(500).send("Error saving student data");
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
