import { useState, useEffect } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    course_name: "",
    teacher_id: ""
  });

  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:4000/courses");
    setCourses(res.data);
  };

  const fetchTeachers = async () => {
    const res = await axios.get("http://localhost:4000/teachers");
    setTeachers(res.data);
  };

  useEffect(() => {
    fetchCourses();
    fetchTeachers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `http://localhost:4000/courses/${editingId}`,
        form
      );
      setEditingId(null);
    } else {
      await axios.post(
        "http://localhost:4000/courses",
        form
      );
    }

    setForm({ course_name: "", teacher_id: "" });
    fetchCourses();
  };

  const handleEdit = (course) => {
    setEditingId(course.course_id);
    setForm({
      course_name: course.course_name,
      teacher_id: course.teacher_id
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(
      `http://localhost:4000/courses/${id}`
    );
    fetchCourses();
  };

  return (
    <div className="card">
      <h2>Courses</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={form.course_name}
          placeholder="Course Name"
          onChange={(e) =>
            setForm({ ...form, course_name: e.target.value })
          }
        />

        <select
          value={form.teacher_id}
          onChange={(e) =>
            setForm({ ...form, teacher_id: e.target.value })
          }
        >
          <option value="">Select Teacher</option>
          {teachers.map((t) => (
            <option
              key={t.teacher_id}
              value={t.teacher_id}
            >
              {t.name}
            </option>
          ))}
        </select>

        <button>
          {editingId ? "Update Course" : "Add Course"}
        </button>
      </form>

      <ul>
        {courses.map((c) => (
          <li key={c.course_id}>
            {c.course_name} - {c.teacher_name}

            <div className="btn-group">
              <button
                className="edit-btn"
                onClick={() => handleEdit(c)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  handleDelete(c.course_id)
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

export default Courses;