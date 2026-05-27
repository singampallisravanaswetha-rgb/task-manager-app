import { useEffect, useState } from "react";
import API from "../api/axios";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const fetchTasks = async () => {

    try {

      const { data } = await API.get("/tasks");

      setTasks(data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    fetchTasks();

  }, []);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const addTask = async () => {

    try {

      await API.post("/tasks", formData);

      fetchTasks();

      setFormData({
        title: "",
        description: "",
      });

    } catch (error) {

      console.log(error);

    }
  };

  const updateTask = async () => {

    try {

      await API.put(
        `/tasks/${editingId}`,
        formData
      );

      setEditingId(null);

      setFormData({
        title: "",
        description: "",
      });

      fetchTasks();

    } catch (error) {

      console.log(error);

    }
  };

  const deleteTask = async (id) => {

    try {

      await API.delete(`/tasks/${id}`);

      fetchTasks();

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">

      <div className="flex justify-between items-center px-8 py-5 border-b border-white/10 bg-white/5">

        <div>

          <h1 className="text-3xl font-bold">
            TaskFlow
          </h1>

          <p className="text-gray-400 text-sm">
            Manage your daily productivity
          </p>

        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
          className="bg-red-500 px-5 py-2 rounded-xl font-semibold"
        >
          Logout
        </button>

      </div>

      <div className="max-w-7xl mx-auto p-6">

        <div className="grid lg:grid-cols-3 gap-6 mb-8">

          <div className="bg-white/10 border border-white/10 rounded-3xl p-6">

            <h2 className="text-2xl font-bold mb-6">

              {editingId ? "Edit Task" : "Create Task"}

            </h2>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 outline-none mb-4"
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 outline-none mb-4 h-32"
            />

            <button
              onClick={editingId ? updateTask : addTask}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 py-3 rounded-xl font-bold"
            >

              {editingId ? "Update Task" : "Add Task"}

            </button>

          </div>

          <div className="lg:col-span-2 grid md:grid-cols-3 gap-6">

            <div className="bg-blue-500/20 rounded-3xl p-6">

              <h3 className="text-lg text-gray-300">
                Total Tasks
              </h3>

              <p className="text-5xl font-bold mt-4">
                {tasks.length}
              </p>

            </div>

            <div className="bg-green-500/20 rounded-3xl p-6">

              <h3 className="text-lg text-gray-300">
                Active Tasks
              </h3>

              <p className="text-5xl font-bold mt-4">
                {tasks.length}
              </p>

            </div>

            <div className="bg-purple-500/20 rounded-3xl p-6">

              <h3 className="text-lg text-gray-300">
                Productivity
              </h3>

              <p className="text-5xl font-bold mt-4">
                100%
              </p>

            </div>

          </div>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {tasks.map((task) => (

            <div
              key={task._id}
              className="bg-white/10 border border-white/10 rounded-3xl p-6"
            >

              <div className="flex justify-between items-start mb-4">

                <h2 className="text-2xl font-bold">
                  {task.title}
                </h2>

                <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                  {task.status}
                </span>

              </div>

              <p className="text-gray-300 mb-6">
                {task.description}
              </p>

              <div className="flex gap-3">

                <button
                  onClick={() => {

                    setEditingId(task._id);

                    setFormData({
                      title: task.title,
                      description: task.description,
                    });

                  }}
                  className="flex-1 bg-blue-500 py-2 rounded-xl font-semibold"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="flex-1 bg-red-500 py-2 rounded-xl font-semibold"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}

export default Dashboard;