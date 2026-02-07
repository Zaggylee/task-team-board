import { useState } from "react";
import { Column } from "./components/Column";
import type { Task, TaskPriority, TaskStatus } from "./types";
import "./index.css";

type BoardColumn = {
  id: string;
  title: string;
  status: TaskStatus;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Design UI", status: "todo", priority: "high" },
    { id: "2", title: "Deploy App", status: "todo", priority: "low" },
  ]);

  // 🔹 Dynamic columns (max 4)
  const [columns, setColumns] = useState<BoardColumn[]>([
    { id: "1", title: "Todo", status: "todo" },
    { id: "2", title: "In Progress", status: "in-progress" },
    { id: "3", title: "Done", status: "done" },
  ]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [status, setStatus] = useState<TaskStatus>("todo");

  function addTask() {
    if (!title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      status,
      priority,
    };

    setTasks((prev) => [...prev, newTask]);
    setTitle("");
  }

  function moveTask(id: string, newStatus: TaskStatus) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  // ➕ Add new column (MAX 4)
  function addColumn() {
    if (columns.length >= 4) return;

    const name = prompt("Enter column name");
    if (!name?.trim()) return;

    const newColumn: BoardColumn = {
      id: crypto.randomUUID(),
      title: name,
      status: "todo", // new column maps to todo-type
    };

    setColumns((prev) => [...prev, newColumn]);
  }

  return (
    <div className="px-30 py-10 bg-gray-200 min-h-screen! text-black/60">
      <div className="bg-white rounded-3xl mb-9 py-4 px-8">
        <h4 className="text-gray-600 pb-4">TEAM TASK BOARD</h4>
        <h1 className="text-3xl font-semibold pb-5">Sprint Overview</h1>

        <div className="flex gap-4 justify-between text-center pb-4">
          <div className="flex flex-col gap-2 w-1/4">
            <p className="text-start">New task</p>
            <input
              className="rounded-2xl border border-black/20 p-4"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2 w-1/4">
            <p className="text-start">Priority</p>
            <select
              className="rounded-2xl border border-black/20 p-4"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 w-1/4">
            <p className="text-start">Column</p>
            <select
              className="rounded-2xl border border-black/20 p-4"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
            >
              {columns.map((col) => (
                <option key={col.id} value={col.status}>
                  {col.title}
                </option>
              ))}
            </select>
          </div>
          <div className="w-1/4 mt-7">
            <button
              onClick={addTask}
              className="bg-[#6366f1] text-white rounded-2xl w-full py-3!"
            >
              Add task
            </button>
          </div>
        </div>
      </div>

      <div className="columns">
        {columns.map((col) => (
          <Column
            key={col.id}
            title={col.title}
            status={col.status}
            tasks={tasks}
            onMove={moveTask}
            onDelete={deleteTask}
          />
        ))}

        {/* ➕ Add Column UI */}
        {columns.length < 4 && (
          <div
            onClick={addColumn}
            className="flex items-center justify-center w-[260px] min-h-[300px] border-2 border-dashed border-gray-400 rounded-2xl cursor-pointer text-gray-500 font-semibold hover:bg-gray-100"
          >
            + Add New Column
          </div>
        )}
      </div>
    </div>
  );
}
