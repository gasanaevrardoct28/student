import { useState, useEffect } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    gender: "",
    level: ""
  });

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:4000/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `http://localhost:4000/students/${editingId}`,
        form
      );
      setEditingId(null);
    } else {
      await axios.post(
        "http://localhost:4000/students",
        form
      );
    }

    setForm({ name: "", gender: "", level: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setEditingId(student.student_id);
    setForm({
      name: student.name,
      gender: student.gender,
      level: student.level
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(
      `http://localhost:4000/students/${id}`
    );
    fetchStudents();
  };

  return (
    <div className="card">
      <h2>Students</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={form.name}
          placeholder="Student Name"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <select
          value={form.gender}
          onChange={(e) =>
            setForm({ ...form, gender: e.target.value })
          }
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Prefer not to say">
            Prefer not to say
          </option>
        </select>

        <input
          value={form.level}
          placeholder="Level"
          onChange={(e) =>
            setForm({ ...form, level: e.target.value })
          }
        />

        <button>
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <ul>
        {students.map((s) => (
          <li key={s.student_id}>
            {s.name} - {s.gender} - {s.level}

            <div className="btn-group">
              <button
                className="edit-btn"
                onClick={() => handleEdit(s)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  handleDelete(s.student_id)
                }
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;