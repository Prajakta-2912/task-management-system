import { Routes, Route, Link, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import ProjectDetails from "./pages/ProjectDetails";
import Login from "./pages/Login";

function App() {

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  // IMPORTANT FIX: LOGIN GUARD
  if (!token) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (

    <div className="flex">

      {/* SIDEBAR (FULL RESTORED) */}

      <div className="w-64 h-screen bg-gray-900 text-white p-4">

        <h1 className="text-xl font-bold mb-6">
          Project Manager
        </h1>

        <nav className="flex flex-col gap-3">

          <Link to="/">Dashboard</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/tasks">Tasks</Link>

        </nav>

        <button
          onClick={logout}
          className="mt-6 bg-red-600 px-3 py-1"
        >
          Logout
        </button>

      </div>

      {/* MAIN ROUTES */}

      <div className="flex-1">

        <Routes>

          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/project/:id" element={<ProjectDetails />} />

        </Routes>

      </div>

    </div>

  );

}

export default App;