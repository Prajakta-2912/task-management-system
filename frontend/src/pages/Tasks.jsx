import { useEffect, useState } from "react";
import axios from "axios";

function Tasks() {

  const [tasks, setTasks] = useState([]);
const [comments, setComments] = useState({});
  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setTasks(res.data || []);
      res.data.forEach((task) => {
  fetchComments(task._id);
});

    } catch (err) {
      console.log(err);
      setTasks([]);
    }
  };

  const fetchComments = async (taskId) => {
  try {

    const res = await axios.get(
      `http://localhost:5000/api/comments/${taskId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setComments((prev) => ({
      ...prev,
      [taskId]: res.data,
    }));

  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
    fetchTasks();
  }, []);

  return (

    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Tasks
      </h1>

      {/* 👇 THIS IS IMPORTANT PART */}

      {tasks.length === 0 ? (
        <p className="text-gray-600">
          No tasks found
        </p>
      ) : (
        tasks.map((t) => (
          <div key={t._id} className="p-3 bg-white shadow mb-2">

            <h3>{t.title}</h3>
            <p>{t.description}</p>
            <p>{t.status}</p>
            <p> Assigned to:{t.assignedTo?.name || "unassigned"}</p>

            <div className="mt-2">
  <strong>Comments:</strong>

  {comments[t._id]?.length > 0 ? (
    comments[t._id].map((c) => (
      <div
        key={c._id}
        className="ml-2 text-sm"
      >
        {c.user?.name}: {c.text}
      </div>
    ))
  ) : (
    <p>No comments</p>
  )}
</div>

          </div>
        ))
      )}

    </div>

  );
}

export default Tasks;