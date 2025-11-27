import React from "react";

function StudentDetails({ student }) {
  return (
    <div className="card">
      <h2 className="card-title">Selected Student</h2>
      {!student ? (
        <p>Click a row in the table to view details.</p>
      ) : (
        <div>
          <div className="detail-row">
            <span className="detail-label">Name:</span>
            <span>{student.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Section:</span>
            <span>{student.section}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Marks:</span>
            <span>{student.marks}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Grade:</span>
            <span>{student.grade}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentDetails;
