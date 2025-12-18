import axios from 'axios';
import type { Task, TaskFormData, TaskStatistics, WeatherData } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Task APIs
export const getTasks = async (): Promise<{ results?: Task[]; count?: number } | Task[]> => {
  const response = await api.get<{ results?: Task[]; count?: number } | Task[]>('/tasks/');
  return response.data;
};

export const createTask = async (taskData: TaskFormData): Promise<Task> => {
  const response = await api.post<Task>('/tasks/', taskData);
  return response.data;
};

export const updateTask = async (taskId: number, taskData: TaskFormData): Promise<Task> => {
  const response = await api.put<Task>(`/tasks/${taskId}/`, taskData);
  return response.data;
};

export const deleteTask = async (taskId: number): Promise<void> => {
  await api.delete(`/tasks/${taskId}/`);
};

export const getTaskStatistics = async (): Promise<TaskStatistics> => {
  const response = await api.get<TaskStatistics>('/tasks/statistics/');
  return response.data;
};

// Weather APIs
export const fetchWeather = async (city: string): Promise<WeatherData> => {
  const response = await api.post<WeatherData>('/weather/fetch_weather/', { city });
  return response.data;
};

export const getWeatherLogs = async (): Promise<WeatherData[]> => {
  const response = await api.get<WeatherData[]>('/weather/latest/');
  return response.data;
};

export default api;
