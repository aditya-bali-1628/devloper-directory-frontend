"use client";

import { useEffect, useState } from "react";
import axios from "axios";

const DeveloperList = ({ refresh }) => {
  const [developers, setDevelopers] = useState([]);

  const fetchDevelopers = async () => {
    try {
      const res = await axios.get(
        "https://devloper-directory-backend-production.up.railway.app/developers"
      );
      setDevelopers(Array.isArray(res.data) ? res.data : []); // ensure array
    } catch (err) {
      console.error("Error fetching developers", err);
    }
  };

  useEffect(() => {
    fetchDevelopers();
  }, [refresh]);

  if (!developers.length)
    return <p className="mt-4 text-center text-gray-500">No developers found.</p>;

  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      {developers.map((dev, idx) => (
        <div
          key={idx}
          className="p-4 bg-white rounded shadow hover:shadow-lg transition"
        >
          <h3 className="font-semibold text-lg text-black">{dev.name}</h3>
          <p className="text-gray-600">{dev.role}</p>
          <p className="text-gray-600">{dev.techStack}</p>
          <p className="text-gray-500">Experience: {dev.experience} yrs</p>
        </div>
      ))}
    </div>
  );
};

export default DeveloperList;
