import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./Component/Login";
import AddEmployee from "./Component/AddEmployee.jsx";
import EmployeeList from "./Component/EmployeeList.jsx";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/add" element={<AddEmployee />} />
        <Route path="/list" element={<EmployeeList />} />
      </Routes>
    </div>
  );
}
