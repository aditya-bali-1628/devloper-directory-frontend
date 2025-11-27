"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const DeveloperForm = ({ onDeveloperAdded }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [techStack, setTechStack] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !role || !techStack || !experience) {
      toast.error("All fields are required!");
      return;
    }

    try {
      await axios.post(
        "https://devloper-directory-backend-production.up.railway.app/developers",
        { name, role, techStack, experience }
      );

      toast.success("Developer added successfully!");
      setName("");
      setRole("");
      setTechStack("");
      setExperience("");

      onDeveloperAdded(); // refresh developer list
    } catch (err) {
      console.error("Error adding developer:", err);
      toast.error("Error adding developer");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-700">Add Developer</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 w-full rounded text-black"
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border p-2 w-full rounded text-black"
      >
        <option value="">Select Role</option>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="Full-Stack">Full-Stack</option>
      </select>

      <input
        type="text"
        placeholder="Tech Stack (comma separated)"
        value={techStack}
        onChange={(e) => setTechStack(e.target.value)}
        className="border p-2 w-full rounded text-black"
      />

      <input
        type="number"
        placeholder="Experience (in years)"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        className="border p-2 w-full rounded text-black"
      />

      <button className="bg-blue-600 text-white py-2 px-4 rounded w-full hover:bg-blue-700">
        Add Developer
      </button>
    </form>
  );
};

export default DeveloperForm;
