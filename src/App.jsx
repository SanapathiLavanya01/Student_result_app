import React, { useEffect, useState } from "react";
import "./styles.css";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load students. Is json-server running?");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSaveStudent = async (student) => {
    try {
      if (student.id) {
        await updateStudent(student.id, student);
      } else {
        await addStudent(student);
      }
      setSelected(null);
      await loadStudents();
    } catch (err) {
      console.error(err);
      setError("Failed to save student. Check console for details.");
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      if (selected && selected.id === id) {
        setSelected(null);
      }
      await loadStudents();
    } catch (err) {
      console.error(err);
      setError("Failed to delete student.");
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Student Result Management</h1>
      {error && <div className="error-text">{error}</div>}
      <div className="layout">
        <StudentList
          students={students}
          onSelect={setSelected}
          onDelete={handleDeleteStudent}
        />
        <div>
          <StudentForm onSave={handleSaveStudent} selected={selected} />
          <StudentDetails student={selected} />
        </div>
      </div>
    </div>
  );
}

export default App;
