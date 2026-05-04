const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL STUDENTS
router.get("/", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// CREATE STUDENT
router.post("/", (req, res) => {
  const { name, gender, level } = req.body;
  db.query(
    "INSERT INTO students (name, gender, level) VALUES (?, ?, ?)",
    [name, gender, level],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Student added successfully" });
    }
  );
});

// UPDATE STUDENT
router.put("/:id", (req, res) => {
  const { name, gender, level } = req.body;
  db.query(
    "UPDATE students SET name=?, gender=?, level=? WHERE student_id=?",
    [name, gender, level, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Student updated successfully" });
    }
  );
});

// DELETE STUDENT
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM students WHERE student_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Student deleted successfully" });
    }
  );
});

module.exports = router;