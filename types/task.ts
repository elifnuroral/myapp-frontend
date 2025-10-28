export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export interface Task {
  id: number;
  title: string;
  description: string;
  category?: string;
  status?: TaskStatus;
  dueDate?: string;
  dueTime?: string;
}
