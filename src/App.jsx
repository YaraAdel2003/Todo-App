import { useEffect, useState } from "react";
import Button from "./components/Button";
import "./App.css";

function App() {
  const [task, setTask] = useState({ 
    id: null, text: "", deadline: "", completed: false });
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/80 shadow-xl rounded-3xl p-5 sm:p-6">
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-5 text-gray-800">
          📝 Todo App
        </h1>

        {/* Inputs */}
        <div className="flex flex-col gap-3 mb-5">
          <input
            type="text"
            value={task.text}
            onChange={(e) => setTask({ ...task, text: e.target.value })}
            placeholder="Enter your task..."
            className="border border-gray-200 rounded-xl p-2.5 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          <input
            type="text"
            value={task.deadline}
            onChange={(e) => setTask({ ...task, deadline: e.target.value })}
            placeholder="Enter deadline..."
            className="border border-gray-200 rounded-xl p-2.5 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          />

          <Button
            text="Add Task"
            onClick={() => {
              if (task.text === "" || task.deadline === "")
                return alert("Please fill in all fields");

              const newTask = { ...task, id: Date.now() };

              setTasks((prev) => [...prev, newTask]);

              setTask({
                id: null,
                text: "",
                deadline: "",
                completed: false,
              });

              localStorage.setItem(
                "tasks",
                JSON.stringify([...tasks, newTask]),
              );
            }}
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 text-white py-2.5 rounded-xl transition duration-300 text-center cursor-pointer"
          />
        </div>

        {/* Tasks */}
        <ul className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
          {tasks.length === 0 && (
            <p className="text-center text-gray-400 text-sm">
              No tasks yet... start adding 🚀
            </p>
          )}

          {tasks.map((item) => (
            <li
              key={item.id}
              className={`p-3 rounded-2xl shadow-sm flex flex-col gap-2 transition hover:shadow-md ${
                item.completed
                  ? "bg-green-50 border border-green-200"
                  : "bg-white border border-gray-100"
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                {/* Text */}
                <div className="flex-1">
                  <p
                    className={`font-medium text-sm sm:text-base break-words ${
                      item.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {item.text}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-400 mt-1">
                    ⏰ {item.deadline}
                  </p>
                </div>

                {/* Status */}
                <span
                  className={`text-[10px] sm:text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                    item.completed
                      ? "bg-green-500 text-white"
                      : "bg-yellow-400 text-white"
                  }`}
                >
                  {item.completed ? "Done" : "Pending"}
                </span>
              </div>

              {/* Buttons */}
              <div className="flex gap-2">
                <Button
                  text="Delete"
                  onClick={() => {
                    setTasks((prev) => prev.filter((t) => t.id !== item.id))

                    localStorage.setItem(
                      "tasks",
                      JSON.stringify(tasks.filter((t) => t.id !== item.id)),
                    )
                  }}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-1.5 rounded-lg text-xs sm:text-sm transition text-center cursor-pointer"
                />

                <Button
                  text="Toggle"
                  onClick={() => {
                    setTasks((prev) =>
                      prev.map((t) =>
                        t.id === item.id
                          ? { ...t, completed: !t.completed }
                          : t,
                      ),
                    )

                    localStorage.setItem(
                      "tasks",
                      JSON.stringify(
                        tasks.map((t) =>
                          t.id === item.id
                            ? { ...t, completed: !t.completed }
                            : t,
                        ),
                      ),
                    )
                  }}
                  className="flex-1 bg-gray-800 hover:bg-black text-white py-1.5 rounded-lg text-xs sm:text-sm transition text-center cursor-pointer"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

}

export default App;
