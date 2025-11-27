import React, { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  section: "",
  marks: "",
  grade: ""
};

function StudentForm({ onSave, selected }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selected) {
      setForm({
        name: selected.name || "",
        section: selected.section || "",
        marks: selected.marks || "",
        grade: selected.grade || ""
      });
    } else {
      setForm(emptyForm);
    }
  }, [selected]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.section || !form.marks || !form.grade) {
      setError("All fields are required.");
      return;
    }
    setError("");
    onSave({
      ...selected,
      ...form,
      marks: Number(form.marks)
    });
    if (!selected) {
      setForm(emptyForm);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">
        {selected ? "Edit Student" : "Add New Student"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter student name"
          />
        </div>
        <div className="form-group">
          <label>Section</label>
          <input
            name="section"
            value={form.section}
            onChange={handleChange}
            placeholder="e.g. A, B, C"
          />
        </div>
        <div className="form-group">
          <label>Marks</label>
          <input
            name="marks"
            type="number"
            value={form.marks}
            onChange={handleChange}
            placeholder="Enter marks"
          />
        </div>
        <div className="form-group">
          <label>Grade</label>
          <input
            name="grade"
            value={form.grade}
            onChange={handleChange}
            placeholder="e.g. A, B, C"
          />
        </div>
        {error && <div className="error-text">{error}</div>}
        <div className="button-row">
          <button type="submit" className="btn btn-primary">
            {selected ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
