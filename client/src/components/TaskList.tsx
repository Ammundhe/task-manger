import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Edit, Trash2 } from 'lucide-react';
import type { Task } from '../types';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
}

const priorityVariants = {
  low: 'success',
  medium: 'warning',
  high: 'destructive',
} as const;

const statusVariants = {
  pending: 'secondary',
  in_progress: 'info',
  completed: 'success',
} as const;

const statusLabels = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <Card className="border bg-card text-card-foreground">
        <CardContent className="flex items-center justify-center h-80">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground font-medium text-lg">
              No tasks yet. Create one to get started!
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
      {tasks.map((task, index) => (
        <Card
          key={task.id}
          className="group"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                {task.title}
              </h3>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(task)}
                  className="h-9 w-9 rounded-xl hover:bg-primary/10 hover:scale-110 transition-all"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(task.id)}
                  className="h-9 w-9 rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10 hover:scale-110 transition-all"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {task.description && (
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                {task.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2.5 items-center">
              <Badge variant={priorityVariants[task.priority]} className="px-3 py-1.5 rounded-lg font-semibold">
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </Badge>
              <Badge variant={statusVariants[task.status]} className="px-3 py-1.5 rounded-lg font-semibold">
                {statusLabels[task.status]}
              </Badge>
              {task.due_date && (
                <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium border-2">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(task.due_date).toLocaleDateString()}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default TaskList;
