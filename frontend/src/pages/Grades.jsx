import { useState, useEffect } from "react";
import axios from "axios";
import "./Grades.css";
function Grades() {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    student_id: "",
    course_id: "",
    assessment_name: "",
    score: ""
  });

  const fetchAll = async () => {
    const g = await axios.get("http://localhost:4000/grades");
    const s = await axios.get("http://localhost:4000/students");
    const c = await axios.get("http://localhost:4000/courses");

    setGrades(g.data);
    setStudents(s.data);
    setCourses(c.data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(`http://localhost:4000/grades/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post("http://localhost:4000/grades", form);
    }

    setForm({ student_id: "", course_id: "", assessment_name: "", score: "" });
    fetchAll();
  };

  const handleEdit = (grade) => {
    setEditingId(grade.grade_id);
    setForm({
      student_id: grade.student_id,
      course_id: grade.course_id,
      assessment_name: grade.assessment_name,
      score: grade.score
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:4000/grades/${id}`);
    fetchAll();
  };

  return (
    <div className="card">
      <h2>Grades</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="grade-form">
        <select
          value={form.student_id}
          onChange={(e) => setForm({ ...form, student_id: e.target.value })}
        >
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s.student_id} value={s.student_id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          value={form.course_id}
          onChange={(e) => setForm({ ...form, course_id: e.target.value })}
        >
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c.course_id} value={c.course_id}>
              {c.course_name}
            </option>
          ))}
        </select>

        <input
          value={form.assessment_name}
          placeholder="Assessment Name"
          onChange={(e) => setForm({ ...form, assessment_name: e.target.value })}
        />

        <input
          type="number"
          value={form.score}
          placeholder="Score"
          onChange={(e) => setForm({ ...form, score: e.target.value })}
        />

        <button>{editingId ? "Update Grade" : "Add Grade"}</button>
      </form>

      {/* TABLE */}
      <table className="grades-table" border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Course</th>
            <th>Assessment</th>
            <th>Score</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {grades.map((g) => (
            <tr key={g.grade_id}>
              <td>{g.student_name}</td>
              <td>{g.course_name}</td>
              <td>{g.assessment_name}</td>
              <td>{g.score}</td>
              <td>
                <button onClick={() => handleEdit(g)} style={{ marginRight: "5px" }}>Edit</button>
                <button onClick={() => handleDelete(g.grade_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Grades;