export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date?: string;
  created_at: string;
  updated_at: string;
}

export interface TaskFormData {
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date?: string;
}

export interface TaskStatistics {
  total_tasks: number;
  tasks_last_7_days: number;
  status_breakdown: {
    pending: number;
    in_progress: number;
    completed: number;
  };
  priority_breakdown: {
    low: number;
    medium: number;
    high: number;
  };
}

export interface WeatherData {
  id: number;
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  wind_speed: number;
  created_at: string;
}

export interface WeatherFetchRequest {
  city: string;
}
