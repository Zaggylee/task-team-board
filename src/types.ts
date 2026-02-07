export type TaskStatus = "todo" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  readonly id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  description?: string; // optional field
}

export interface Column {
  id: string;
  title: string;
  status: TaskStatus;
}
