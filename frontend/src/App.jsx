import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

const emptyForm = {
  name: "",
  department: "",
  email: "",
  phoneNumber: "",
};

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
      setError("");
      const res = await getStudents();
      setStudents(res.data);
    } catch {
      setError("Could not load students. Check if Spring Boot is running on port 8080.");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      if (editingId !== null) {
        await updateStudent(editingId, form);
        setMessage("Student updated successfully.");
        setEditingId(null);
      } else {
        await createStudent(form);
        setMessage("Student registered successfully.");
      }
      setForm(emptyForm);
      await loadStudents();
    } catch {
      setError("Failed to save student. Check duplicate email or backend logs.");
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setForm({
      name: student.name,
      department: student.department,
      email: student.email,
      phoneNumber: student.phoneNumber,
    });
    setMessage("");
    setError("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteStudent(id);
      setMessage("Student deleted.");
      if (editingId === id) {
        handleCancelEdit();
      }
      await loadStudents();
    } catch {
      setError("Failed to delete student.");
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "2rem auto", fontFamily: "sans-serif", padding: "0 1rem" }}>
      <h1>Student Management System</h1>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.75rem", marginBottom: "2rem" }}>
        <h2>{editingId !== null ? `Edit Student (ID: ${editingId})` : "Register Student"}</h2>
        <input
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="phoneNumber"
          placeholder="Phone Number"
          value={form.phoneNumber}
          onChange={handleChange}
          required
        />
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button type="submit">{editingId !== null ? "Update Student" : "Register Student"}</button>
          {editingId !== null && (
            <button type="button" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2>Student List</h2>
      <table border="1" cellPadding="8" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6" align="center">No students found</td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.department}</td>
                <td>{s.email}</td>
                <td>{s.phoneNumber}</td>
                <td>
                  <button type="button" onClick={() => handleEdit(s)}>
                    Edit
                  </button>{" "}
                  <button type="button" onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}