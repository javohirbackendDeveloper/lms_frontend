import React from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/header/Header";
import Landing from "./components/landing/Landing";
import DirectorRegister from "./pages/auth/register/DirectorRegister";
import "./App.css";
import { Toaster } from "react-hot-toast";
import StudentLogin from "./pages/auth/login/StudentLogin";
import TeacherLogin from "./pages/auth/login/TeacherLogin";
import ManagerLogin from "./pages/auth/login/ManagerLogin";
import DirectorLogin from "./pages/auth/login/DirectorLogin";
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<DirectorRegister />} />
        <Route path="/studentLogin" element={<StudentLogin />} />
        <Route path="/teacherLogin" element={<TeacherLogin />} />
        <Route path="/managerLogin" element={<ManagerLogin />} />
        <Route path="/directorLogin" element={<DirectorLogin />} />
      </Routes>
      <Toaster />
    </div>
  );
}
