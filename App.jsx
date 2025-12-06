import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Education from "./Education";
import Services from "./Services";
import Contact from "./Contact";
import Signup from "./Signup";
import Signin from "./Signin";
import EducationForm from "./EducationForm";
import ProjectForm from "./ProjectForm";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/education" element={<Education />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />

        {/* Backend CRUD Forms */}
        <Route path="/educationform" element={<EducationForm />} />
        <Route path="/projectform" element={<ProjectForm />} />
      </Routes>
    </BrowserRouter>
  );
}