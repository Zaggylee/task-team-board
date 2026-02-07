import type { Task, TaskStatus } from "../types";

interface TaskCardProps {
  task: Task;
  onMove: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onMove, onDelete }: TaskCardProps) {
  return (
    <div className={`task-card priority-${task.priority}`}>
      <h4 className="text-[1.2rem]! pb-2">{task.title}</h4>
      <p className="priority pb-2">Priority: {task.priority}</p>

      <div className="actions">
        {task.status !== "done" && (
          <button
            className="bg-white px-4 rounded-3xl border border-gray-500"
            onClick={() =>
              onMove(task.id, task.status === "todo" ? "in-progress" : "done")
            }
          >
            →
          </button>
        )}
        <button
          className="bg-red-200 text-red-400 border border-red-400 px-4 rounded-3xl"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
