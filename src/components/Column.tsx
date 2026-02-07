import type { Task, TaskStatus } from "../types";

import { TaskCard } from "./TaskCard";

interface ColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onMove: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

export function Column({
  title,
  status,
  tasks,
  onMove,
  onDelete,
}: ColumnProps) {
  const filtered = tasks.filter((task) => task.status === status);

  return (
    <div className="bg-white rounded-2xl p-4 ">
      <header className="flex justify-between pb-5">
        <h3 className="font-semibold">{title}</h3>
        <span className=" bg-gray-300 px-2 rounded-full">
          {filtered.length}
        </span>
      </header>

      {filtered.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onMove={onMove}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
