const express = require("express");
const router = express.Router();
const db = require("../db");

// ================= GET ALL =================
router.get("/", (req, res) => {
  db.query("SELECT * FROM teachers", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ================= CREATE =================
router.post("/", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "INSERT INTO teachers (name, email) VALUES (?, ?)",
    [name, email],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Teacher added" });
    }
  );
});

// ================= UPDATE =================
router.put("/:id", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "UPDATE teachers SET name=?, email=? WHERE teacher_id=?",
    [name, email, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Teacher updated" });
    }
  );
});

// ================= DELETE =================
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM teachers WHERE teacher_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Teacher deleted" });
    }
  );
});

module.exports = router;