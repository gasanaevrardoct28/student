const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL GRADES WITH STUDENT & COURSE NAMES
router.get("/", (req, res) => {
  db.query(
    `SELECT grades.*, 
            students.name AS student_name, 
            courses.course_name
     FROM grades
     JOIN students ON grades.student_id = students.student_id
     JOIN courses ON grades.course_id = courses.course_id`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

// CREATE GRADE
router.post("/", (req, res) => {
  const { student_id, course_id, assessment_name, score } = req.body;
  db.query(
    "INSERT INTO grades (student_id, course_id, assessment_name, score) VALUES (?, ?, ?, ?)",
    [student_id, course_id, assessment_name, score],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Grade added successfully" });
    }
  );
});

// UPDATE GRADE
router.put("/:id", (req, res) => {
  const { student_id, course_id, assessment_name, score } = req.body;
  db.query(
    "UPDATE grades SET student_id=?, course_id=?, assessment_name=?, score=? WHERE grade_id=?",
    [student_id, course_id, assessment_name, score, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Grade updated successfully" });
    }
  );
});

// DELETE GRADE
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM grades WHERE grade_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Grade deleted successfully" });
    }
  );
});

module.exports = router;