"use client";

import { useState } from "react";
import DeveloperForm from "./components/DeveloperForm";
import DeveloperList from "./components/DeveloperList";
import Toast from "./components/Toast";

export default function Home() {
  const [refresh, setRefresh] = useState(false);

  const handleDeveloperAdded = () => {
    setRefresh((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Developer Directory
        </h1>

        <DeveloperForm onDeveloperAdded={handleDeveloperAdded} />
        <DeveloperList refresh={refresh} />
        <Toast />
      </div>
    </div>
  );
}
