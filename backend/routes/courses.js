const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL COURSES WITH TEACHER NAMES
router.get("/", (req, res) => {
  db.query(
    `SELECT courses.*, teachers.name AS teacher_name
     FROM courses
     LEFT JOIN teachers ON courses.teacher_id = teachers.teacher_id`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

// CREATE COURSE
router.post("/", (req, res) => {
  const { course_name, teacher_id } = req.body;
  db.query(
    "INSERT INTO courses (course_name, teacher_id) VALUES (?, ?)",
    [course_name, teacher_id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Course added successfully" });
    }
  );
});

// UPDATE COURSE
router.put("/:id", (req, res) => {
  const { course_name, teacher_id } = req.body;
  db.query(
    "UPDATE courses SET course_name=?, teacher_id=? WHERE course_id=?",
    [course_name, teacher_id, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Course updated successfully" });
    }
  );
});

// DELETE COURSE
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM courses WHERE course_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Course deleted successfully" });
    }
  );
});

module.exports = router;