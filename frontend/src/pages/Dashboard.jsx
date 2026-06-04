import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Dashboard() {

  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [totalTasks, setTotalTasks] = useState(0);

  const [completedTasks, setCompletedTasks] = useState(0);

  const [pendingTasks, setPendingTasks] = useState(0);

  // Fetch Projects

  const fetchProjects = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/projects",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProjects(response.data);

      let allTasks = [];

      for (const project of response.data) {

        const taskResponse = await axios.get(
          `http://localhost:5000/api/tasks/${project._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        allTasks = [...allTasks, ...taskResponse.data];

      }

      setTotalTasks(allTasks.length);

      setCompletedTasks(
        allTasks.filter((task) => task.status === "done").length
      );

      setPendingTasks(
        allTasks.filter((task) => task.status !== "done").length
      );

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchProjects();

  }, []);

  // Create Project

  const createProject = async () => {

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/projects",
        {
          title,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");

      setDescription("");

      fetchProjects();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-zinc-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-10">
        Dashboard 🚀
      </h1>

      {/* Stats */}

      <div className="grid grid-cols-4 gap-6 mb-10">

        <div className="bg-zinc-900 p-6 rounded-2xl">

          <h2 className="text-zinc-400 mb-2">
            Total Projects
          </h2>

          <p className="text-4xl font-bold">
            {projects.length}
          </p>

        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">

          <h2 className="text-zinc-400 mb-2">
            Total Tasks
          </h2>

          <p className="text-4xl font-bold">
            {totalTasks}
          </p>

        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">

          <h2 className="text-zinc-400 mb-2">
            Completed Tasks
          </h2>

          <p className="text-4xl font-bold text-green-500">
            {completedTasks}
          </p>

        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">

          <h2 className="text-zinc-400 mb-2">
            Pending Tasks
          </h2>

          <p className="text-4xl font-bold text-yellow-500">
            {pendingTasks}
          </p>

        </div>

      </div>

      {/* Create Project Form */}

      <div className="bg-zinc-900 p-6 rounded-2xl mb-10">

        <h2 className="text-2xl font-bold mb-4">
          Create Project
        </h2>

        <div className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-3 rounded-lg bg-zinc-800 text-white outline-none"
          />

          <textarea
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="p-3 rounded-lg bg-zinc-800 text-white outline-none"
          />

          <button
            onClick={createProject}
            className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg"
          >
            Create Project
          </button>

        </div>

      </div>

      {/* Projects Grid */}

      <div className="grid grid-cols-3 gap-6">

        {
          projects.map((project) => (

            <Link
              to={`/project/${project._id}`}
              key={project._id}
            >

              <div className="bg-zinc-900 p-6 rounded-2xl hover:bg-zinc-800 transition duration-300 h-full">

                <h2 className="text-2xl font-bold mb-3">
                  {project.title}
                </h2>

                <p className="text-zinc-400">
                  {project.description}
                </p>

              </div>

            </Link>

          ))
        }

      </div>

    </div>

  );

}

export default Dashboard;