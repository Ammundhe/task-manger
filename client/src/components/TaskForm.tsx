import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select } from './ui/select';
import type { Task, TaskFormData } from '../types';

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
  editingTask: Task | null;
  onCancel: () => void;
}

function TaskForm({ onSubmit, editingTask, onCancel }: TaskFormProps) {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
    due_date: '',
  });

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        priority: editingTask.priority || 'medium',
        status: editingTask.status || 'pending',
        due_date: editingTask.due_date || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        status: 'pending',
        due_date: '',
      });
    }
  }, [editingTask]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    if (!editingTask) {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        status: 'pending',
        due_date: '',
      });
    }
  };

  return (
    <Card className="h-fit bg-card text-card-foreground">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl font-bold flex items-center gap-3">
          <span className="w-1.5 h-6 bg-linear-to-b from-purple-600 to-indigo-600 rounded-full"></span>
          {editingTask ? 'Edit Task' : 'Create New Task'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2.5">
            <Label htmlFor="title" className="text-sm font-semibold text-foreground">
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter task title"
              className="h-11 rounded-xl border-2 focus:border-primary transition-colors"
            />
          </div>

          <div className="space-y-2.5">
            <Label htmlFor="description" className="text-sm font-semibold text-foreground">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              className="rounded-xl border-2 focus:border-primary transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <Label htmlFor="priority" className="text-sm font-semibold text-foreground">Priority</Label>
              <Select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="h-11 rounded-xl border-2 focus:border-primary transition-colors"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Select>
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="status" className="text-sm font-semibold text-foreground">Status</Label>
              <Select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="h-11 rounded-xl border-2 focus:border-primary transition-colors"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </Select>
            </div>
          </div>

          <div className="space-y-2.5">
            <Label htmlFor="due_date" className="text-sm font-semibold text-foreground">Due Date</Label>
            <Input
              id="due_date"
              type="date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              className="h-11 rounded-xl border-2 focus:border-primary transition-colors"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 h-11 rounded-xl font-semibold transition-all hover:scale-[1.02]">
              {editingTask ? 'Update Task' : 'Create Task'}
            </Button>
            {editingTask && (
              <Button
                type="button"
                variant="destructive"
                onClick={onCancel}
                className="h-11 rounded-xl font-semibold transition-all hover:scale-[1.02]"
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default TaskForm;
