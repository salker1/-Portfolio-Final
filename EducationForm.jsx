import React from "react";
import { useState } from "react";

function EducationForm() {
  const [formData, setFormData] = useState({
    degree: "",
    institution: "",
    year: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/qualifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) setMessage("Education added successfully!");
      else setMessage(data.error || "Failed to add education");
    } catch (err) {
      setMessage("Error connecting to server");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto" }}>
      <h2>Add Education</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="degree"
          placeholder="Degree"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="institution"
          placeholder="Institution"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="year"
          placeholder="Year"
          onChange={handleChange}
          required
        />
        <button type="submit">Add</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default EducationForm;
