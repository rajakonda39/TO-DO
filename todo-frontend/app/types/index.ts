export interface Task {
  id: string;
  title: string;
  description?: string | null;
  color: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  color: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  color?: string;
  completed?: boolean;
}