import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function ProjectDetails() {

  const { id } = useParams();

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");
  const [users, setUsers] = useState([]);
const [assignedTo, setAssignedTo] = useState("");
const [comment, setComment] = useState("");
const [comments, setComments] = useState({});
const [project, setProject] = useState(null);
const [selectedUser, setSelectedUser] = useState("");

  // Fetch Tasks

  const fetchTasks = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        `http://localhost:5000/api/tasks/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(response.data);
      

    } catch (error) {

      console.log(error);

    }
  };

  const addMember = async () => {
  try {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/projects/${id}/members`,
      {
        userId: selectedUser,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    
    alert("Member Added ✅");

    fetchProject(); // refresh members

  } catch (error) {
    console.log(error);
  }
};
    const fetchUsers = async () => {
  try {
    const res = await axios.get(
      "http://localhost:5000/api/users"
    );

    setUsers(res.data);

  } catch (error) {
    console.log(error);
  }
};

const fetchProject = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/projects",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const currentProject = res.data.find(
      (p) => p._id === id
    );

    setProject(currentProject);

  } catch (error) {
    console.log(error);
  }
};



  useEffect(() => {

    fetchTasks();
    fetchUsers();
    fetchProject();

  }, []);

  // Create Task

  const createTask = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/tasks",
        {
          title,
          description,
          project: id,
          assignedTo: assignedTo ? assignedTo: null,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      

      setTitle("");
      setDescription("");
      setAssignedTo("");

      fetchTasks();

    } catch (error) {

      console.log(error);
      console.log(error.response?.data);
  alert(error.response?.data?.message || "Task Create Failed");

    }

  };

  // Update Status

  const updateStatus = async (taskId, newStatus) => {

    try {

      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTasks();

    } catch (error) {

      console.log(error);

    }

  };

  // Delete Task

  const deleteTask = async (taskId) => {

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTasks();

    } catch (error) {

      console.log(error);

    }

  };

  const addComment = async (taskId) => {
    alert("Button Clicked");
  try {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/comments",
      {
        text: comment,
        task: taskId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

   
    setComment("");
    alert("Comment Added ✅");
    fetchComments(taskId);

  } catch (error) {
    console.log(error);
  }
};
const removeMember = async (memberId) => {
  try {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/projects/${id}/remove-member`,
      {
        userId: memberId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Member Removed ✅");

    fetchProject(); // UI refresh

  } catch (error) {
    console.log(error);
  }
};

const fetchComments = async (taskId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(
      `http://localhost:5000/api/comments/${taskId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setComments((prev) => ({
      ...prev,
      [taskId]: response.data,
    }));

  } catch (error) {
    console.log(error);
  }
};

  return (

    <div className="min-h-screen bg-zinc-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Project Tasks 🚀
      </h1>


      <div className="bg-zinc-900 p-4 rounded mb-6">
  <h2 className="text-xl font-bold mb-2">
    👥 Team Members
  </h2>

  <div className="flex gap-2 flex-wrap">
  {project?.members?.map((m) => (
    <div key={m._id} className="flex items-center gap-2">

      <span className="bg-blue-600 px-3 py-1 rounded">
        {m.name}
      </span>

      <button
        onClick={() => removeMember(m._id)}
        className="bg-red-600 px-2 py-1 rounded text-sm"
      >
        ❌
      </button>

    </div>
  ))}
</div>
</div>
<div className="mt-3 flex gap-2">

  <select
    value={selectedUser}
    onChange={(e) => setSelectedUser(e.target.value)}
    className="p-2 bg-zinc-800 rounded"
  >
    <option value="">Select User</option>

    {users.map((u) => (
      <option key={u._id} value={u._id}>
        {u.name}
      </option>
    ))}
  </select>

  <button
    onClick={addMember}
    className="bg-green-600 px-3 py-2 rounded"
  >
    Add Member
  </button>

</div>

      {/* Create Task Form */}

      <div className="bg-zinc-900 p-6 rounded-2xl mb-10">

        <h2 className="text-2xl font-bold mb-4">
          Create Task
        </h2>

        <div className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-3 rounded-lg bg-zinc-800 text-white outline-none"
          />

          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="p-3 rounded-lg bg-zinc-800 text-white outline-none"
          />

          <select
  value={assignedTo}
  onChange={(e) => setAssignedTo(e.target.value)}
  className="p-3 rounded-lg bg-zinc-800 text-white outline-none"
>
  <option value="">Assign User</option>

  {users.map((user) => (
    <option
      key={user._id}
      value={user._id}
    >
      {user.name}
    </option>
  ))}
</select>


          <button
            type="button"
            onClick={createTask}
            className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg"
          >
            Create Task
          </button>

        </div>

      </div>

      {/* Task Board */}

      <div className="grid grid-cols-3 gap-6">

        {/* TODO */}

        <div className="bg-zinc-900 p-5 rounded-2xl">

          <h2 className="text-2xl font-bold mb-6">
            TODO
          </h2>

          <div className="flex flex-col gap-4">

            {
              tasks
                .filter((task) => task.status === "todo")
                .map((task) => (

                  <div
                    key={task._id}
                    className="bg-zinc-800 p-4 rounded-xl"
                  >

                    <h3 className="text-xl font-semibold mb-2">
                      {task.title}
                    </h3>

                    <p className="text-zinc-400 mb-4">
                      {task.description}
                    </p>
                    <p className="text-green-400">
  Assigned To: {task.assignedTo?.name || "Unassigned"}
</p>

<input
  type="text"
  placeholder="Write Comment..."
  value={comment}
  onChange={(e) => setComment(e.target.value)}
  className="p-2 rounded-lg bg-zinc-700 text-white w-full mt-3"
/>




<button
  onClick={() => addComment(task._id)}
  className="bg-purple-600 px-3 py-2 rounded-lg mt-2"
>
  Add Comment
</button>

<div className="mt-3">
  {comments[task._id] &&
    comments[task._id].map((c) => (
      <div key={c._id} className="bg-zinc-700 p-2 rounded mt-2">
        <p>{c.user?.name}</p>
        <p>{c.text}</p>
      </div>
    ))}
</div>


                    <button
                      onClick={() =>
                        updateStatus(task._id, "inprogress")
                      }
                      className="bg-blue-600 px-3 py-2 rounded-lg text-sm"
                    >
                      Move to In Progress
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="bg-red-600 px-3 py-2 rounded-lg text-sm mt-2 ml-2"
                    >
                      Delete
                    </button>

                  </div>

                ))
            }

          </div>

        </div>

        {/* IN PROGRESS */}

        <div className="bg-zinc-900 p-5 rounded-2xl">

          <h2 className="text-2xl font-bold mb-6">
            IN PROGRESS
          </h2>

          <div className="flex flex-col gap-4">

            {
              tasks
                .filter((task) => task.status === "inprogress")
                .map((task) => (

                  <div
                    key={task._id}
                    className="bg-zinc-800 p-4 rounded-xl"
                  >

                    <h3 className="text-xl font-semibold mb-2">
                      {task.title}
                    </h3>

                    <p className="text-zinc-400 mb-4">
                      {task.description}
                    </p>
                    <p className="text-green-400">
  Assigned To: {task.assignedTo?.name || "Unassigned"}
</p>

<input
  type="text"
  placeholder="Write Comment..."
  value={comment}
  onChange={(e) => setComment(e.target.value)}
  className="p-2 rounded-lg bg-zinc-700 text-white w-full mt-3"
/>



<button
  onClick={() => addComment(task._id)}
  className="bg-purple-600 px-3 py-2 rounded-lg mt-2"
>
  Add Comment
</button>

<div className="mt-3">
  {comments[task._id] &&
    comments[task._id].map((c) => (
      <div key={c._id} className="bg-zinc-700 p-2 rounded mt-2">
        <p>{c.user?.name}</p>
        <p>{c.text}</p>
      </div>
    ))}
</div>


          <button
                      onClick={() =>
                        updateStatus(task._id, "done")
                      }
                      className="bg-green-600 px-3 py-2 rounded-lg text-sm"
                    >
                      Move to Done
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="bg-red-600 px-3 py-2 rounded-lg text-sm mt-2 ml-2"
                    >
                      Delete
                    </button>

                  </div>

                ))
            }

          </div>

        </div>

        {/* DONE */}

        <div className="bg-zinc-900 p-5 rounded-2xl">

          <h2 className="text-2xl font-bold mb-6">
            DONE
          </h2>

          <div className="flex flex-col gap-4">

            {
              tasks
                .filter((task) => task.status === "done")
                .map((task) => (

                  <div
                    key={task._id}
                    className="bg-zinc-800 p-4 rounded-xl"
                  >

                    <h3 className="text-xl font-semibold mb-2">
                      {task.title}
                    </h3>

                    <p className="text-zinc-400 mb-4">
                      {task.description}
                    </p>
                    <p className="text-green-400">
  Assigned To: {task.assignedTo?.name || "Unassigned"}
</p>

<input
  type="text"
  placeholder="Write Comment..."
  value={comment}
  onChange={(e) => setComment(e.target.value)}
  className="p-2 rounded-lg bg-zinc-700 text-white w-full mt-3"
/>



<button
  onClick={() => addComment(task._id)}
  className="bg-purple-600 px-3 py-2 rounded-lg mt-2"
>
  Add Comment
</button>

<div className="mt-3">
  {comments[task._id] &&
    comments[task._id].map((c) => (
      <div key={c._id} className="bg-zinc-700 p-2 rounded mt-2">
        <p>{c.user?.name}</p>
        <p>{c.text}</p>
      </div>
    ))}
</div>


                    <button
                      onClick={() => deleteTask(task._id)}
                      className="bg-red-600 px-3 py-2 rounded-lg text-sm"
                    >
                      Delete
                    </button>

                  </div>

                ))
            }

          </div>

        </div>

      </div>

    </div>

  );

}

export default ProjectDetails;