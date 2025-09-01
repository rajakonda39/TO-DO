export interface Task {
  id: string;
  title: string;
  description?: string | null;  // Added description
  color: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  color?: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  color?: string;
  completed?: boolean;
}