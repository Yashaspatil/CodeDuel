const express = require("express");
const app = express();

// STUDENT DATA
const students = [
    { id: 1, name: "Aarav", branch: "CSE", marks: { maths: 88, physics: 76, programming: 92 }, hobbies: ["chess", "cycling"] },
    { id: 2, name: "Diya", branch: "ECE", marks: { maths: 72, physics: 81, programming: 65 }, hobbies: ["painting", "reading"] },
    { id: 3, name: "Rohan", branch: "CSE", marks: { maths: 55, physics: 48, programming: 70 }, hobbies: ["football", "gaming"] },
    { id: 4, name: "Sneha", branch: "MECH", marks: { maths: 91, physics: 84, programming: 78 }, hobbies: ["badminton", "music"] },
    { id: 5, name: "Karthik", branch: "ECE", marks: { maths: 67, physics: 59, programming: 74 }, hobbies: ["photography"] },
    { id: 6, name: "Meera", branch: "CSE", marks: { maths: 95, physics: 89, programming: 97 }, hobbies: ["coding", "trekking", "reading"] },
    { id: 7, name: "Vikram", branch: "MECH", marks: { maths: 45, physics: 62, programming: 51 }, hobbies: ["cricket", "gaming"] },
    { id: 8, name: "Ananya", branch: "META", marks: { maths: 78, physics: 85, programming: 69 }, hobbies: ["dancing", "baking"] },
    { id: 9, name: "Imran", branch: "ECE", marks: { maths: 83, physics: 70, programming: 88 }, hobbies: ["guitar", "cycling"] },
    { id: 10, name: "Tanvi", branch: "META", marks: { maths: 60, physics: 0, programming: 72 }, hobbies: [] }
];

// TASK 1: Calculate individual student average
function studentAverage(student) {
    const arr = Object.values(student.marks);

    let n =arr.length;
    let sum=0;

    for (let i =0;i<n;i++) {
        sum +=arr[i];
    }

    return sum/n;
}

// TASK 2: Calculate class average
function classAverage(students) {
    let avg =0;

    for (let i=0;i<students.length;i++) {
        avg +=studentAverage(students[i]);
    }

    return avg/students.length;
}

// TASK 3: API ROUTES

app.get("/students", (req, res) => {
    const result =students.map(student => ({
        name:student.name,
        average:Number(studentAverage(student).toFixed(2))
    }));

    res.json(result);
});

app.get("/students/:id", (req, res)=>{
    const id =Number(req.params.id);

    const student =students.find(s =>s.id===id);

    if (!student) {
        return res.status(404).json({
            error: "Student not found"
        });
    }

    res.json({
        name: student.name,
        average: Number(studentAverage(student).toFixed(2))
    });
});

app.get("/stats", (req, res) => {
    const average=Number(classAverage(students).toFixed(2));

    res.json({
        classAverage:average
    });
});
app.listen(3000, ()=> {
    console.log("Server running at http://localhost:3000");
});