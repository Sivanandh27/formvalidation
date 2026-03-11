import { useState } from "react";

function Table() {
  const students = [
    { id: 1, name: "Arun", regno: "101", mark: 85 },
    { id: 2, name: "Kumar", regno: "102", mark: 78 },
    { id: 3, name: "Priya", regno: "103", mark: 92 },
    { id: 4, name: "Rahul", regno: "104", mark: 88 }
  ];

  return (
    <div style={{textAlign:"center", marginTop:"40px"}}>
      <h2>Student Table</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Reg No</th>
            <th>Mark</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.regno}</td>
              <td>{student.mark}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default Table;