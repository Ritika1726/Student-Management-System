const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    roll: String,
    email: String,
    course: String,
    marks: Number,
    attendance: Number
});

const Student = mongoose.model("Student", studentSchema);

// GET Students
app.get("/students", async (req, res) => {

    const students = await Student.find();

    res.json(students);

});

// ADD Student
app.post("/students", async (req, res) => {

    const student = new Student(req.body);

    await student.save();

    res.json({
        message: "Student Added Successfully"
    });

});


// DELETE Student
app.delete("/students/:id", async (req, res) => {

    console.log("Delete ID:", req.params.id);

    try {

        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        console.log("Deleted Student:", deletedStudent);

        res.json({
            message: "Student Deleted Successfully"
        });

    } catch (error) {

        console.log("Delete Error:", error);

        res.status(500).json({
            message: "Error deleting student"
        });
 
    }

});
// UPDATE Student
app.put("/students/:id", async (req, res) => {

    try {

        await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Student Updated Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error updating student"
        });

    }

});
app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});
