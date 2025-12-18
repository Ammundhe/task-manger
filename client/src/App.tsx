import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import WeatherSection from './components/WeatherSection';
import DataVisualization from './components/DataVisualization';
import { Button } from './components/ui/button';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';
import type { Task, TaskFormData } from './types';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchTasks();
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      const tasksArray = Array.isArray(data) ? data : (data.results || []);
      setTasks(tasksArray);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData: TaskFormData) => {
    try {
      await createTask(taskData);
      fetchTasks();
      setError(null);
    } catch (err) {
      setError('Failed to create task');
      console.error(err);
    }
  };

  const handleUpdateTask = async (taskData: TaskFormData) => {
    if (!editingTask) return;
    try {
      await updateTask(editingTask.id, taskData);
      fetchTasks();
      setEditingTask(null);
      setError(null);
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      await deleteTask(taskId);
      fetchTasks();
      setError(null);
    } catch (err) {
      setError('Failed to delete task');
      console.error(err);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', !darkMode ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen relative">
      <div className="mx-auto px-4 sm:px-6 lg:px-10 py-12 relative z-10">
        {/* Header */}
        <div className="border bg-card text-card-foreground p-10 mb-12 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-black bg-linear-to-r from-purple-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent mb-3">
                Task Manager
              </h1>
              <p className="text-muted-foreground text-lg font-medium">
                Full Stack Application with Django & React
              </p>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleDarkMode}
              className="rounded-full w-12 h-12 backdrop-blur-sm border-2 hover:scale-110 transition-transform"
            >
              {darkMode ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-destructive/10 backdrop-blur-sm border-2 border-destructive/30 text-destructive px-6 py-4 rounded-2xl mb-8 font-medium">
            {error}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <TaskForm
              onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
              editingTask={editingTask}
              onCancel={handleCancelEdit}
            />
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <span className="w-2 h-8 bg-linear-to-b from-purple-600 to-indigo-600 rounded-full"></span>
                Your Tasks
              </h2>
              <p className="text-muted-foreground mt-2 ml-5">Manage and track your daily tasks</p>
            </div>
            {loading ? (
              <div className="flex items-center justify-center h-96 border bg-card text-card-foreground">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
                  <div className="text-muted-foreground font-medium">Loading tasks...</div>
                </div>
              </div>
            ) : (
              <TaskList
                tasks={tasks}
                onEdit={handleEdit}
                onDelete={handleDeleteTask}
              />
            )}
          </div>
        </div>

        {/* Data Visualization */}
        <DataVisualization />

        {/* Weather Section */}
        <WeatherSection />
      </div>
    </div>
  );
}

export default App;
