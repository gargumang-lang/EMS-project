import React from "react";
import { useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const navigate = useNavigate();
  const employee = JSON.parse(localStorage.getItem("employeeData"));

  return (
    <div className="list-container">
      <h2>Employee List</h2>
      {employee ? (
        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{employee.name}</td>
              <td>{employee.age}</td>
              <td>{employee.department}</td>
            </tr>
          </tbody>
        </table>
      ) : (
        <p>No employee data found.</p>
      )}
      <button onClick={() => navigate("/add")}>Add New Employee</button>
    </div>
  );
}
