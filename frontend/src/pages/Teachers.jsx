import { useState, useEffect } from "react";
import axios from "axios";

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  const fetchTeachers = async () => {
    const res = await axios.get("http://localhost:4000/teachers");
    setTeachers(res.data);
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `http://localhost:4000/teachers/${editingId}`,
        form
      );
      setEditingId(null);
    } else {
      await axios.post(
        "http://localhost:4000/teachers",
        form
      );
    }

    setForm({ name: "", email: "" });
    fetchTeachers();
  };

  const handleEdit = (teacher) => {
    setEditingId(teacher.teacher_id);
    setForm({
      name: teacher.name,
      email: teacher.email
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(
      `http://localhost:4000/teachers/${id}`
    );
    fetchTeachers();
  };

  return (
    <div className="card">
      <h2>Teachers</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={form.name}
          placeholder="Teacher Name"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          value={form.email}
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <button>
          {editingId ? "Update Teacher" : "Add Teacher"}
        </button>
      </form>

      <ul>
        {teachers.map((t) => (
          <li key={t.teacher_id}>
            {t.name} - {t.email}

            <div className="btn-group">
              <button
                className="edit-btn"
                onClick={() => handleEdit(t)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  handleDelete(t.teacher_id)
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

export default Teachers;