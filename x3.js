app.get("/students", (req, res) => {
    const result = students.map(student => ({
        name: student.name,
        average: Number(studentAverage(student).toFixed(2))
    }));

    res.json(result);
});

app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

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
    const average = Number(classAverage(students).toFixed(2));

    res.json({
        classAverage: average
    });
});
