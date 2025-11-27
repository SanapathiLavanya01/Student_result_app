const API_URL = "http://localhost:3001/students";

// GET all students
export const getStudents = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }
  return response.json();
};

// ADD a new student
export const addStudent = async (student) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });
  if (!response.ok) {
    throw new Error("Failed to add student");
  }
  return response.json();
};

// UPDATE a student
export const updateStudent = async (id, student) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });
  if (!response.ok) {
    throw new Error("Failed to update student");
  }
  return response.json();
};

// DELETE a student
export const deleteStudent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) {
    throw new Error("Failed to delete student");
  }
  return true;
};
