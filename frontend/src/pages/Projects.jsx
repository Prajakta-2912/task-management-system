import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Projects() {

  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {

    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/projects",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setProjects(res.data);

  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">Projects</h1>

      <div className="grid grid-cols-3 gap-4">

        {projects.map(p => (

          <Link key={p._id} to={`/project/${p._id}`}>

            <div className="bg-white p-4 shadow">

              <h2 className="font-bold">{p.title}</h2>
              <p className="text-gray-600">{p.description}</p>

            </div>

          </Link>

        ))}

      </div>

    </div>

  );

}

export default Projects;