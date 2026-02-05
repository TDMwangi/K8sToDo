import { useState, useEffect } from 'react';
import { Plus, Pencil } from 'lucide-react';

import { Label } from '../components/ui/Label';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { CheckboxList } from './ui/checkbox/CheckboxList';
import { createTodo, getTodos, updateTodo, deleteTodo } from '../api/todos';
import type { CheckboxItem } from '../types/checkbox';
import { SuccessNotification } from '../components/ui/notification/SuccessNotification';
import { ErrorNotification } from '../components/ui/notification/ErrorNotification';
import { LoadingSpinner, LoadingState } from '../components/ui/LoadingSpinner';
import { FormDialog } from '../components/ui/dialog/FormDialog';
import { ConfirmDialog } from '../components/ui/dialog/ConfirmDialog';

export const Home = () => {
  const [task, setTask] = useState('');
  const [loading, setLoading] = useState(false);
  const [todos, setTodos] = useState<CheckboxItem[]>([]);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<CheckboxItem | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingTodoId, setDeletingTodoId] = useState<string | null>(null);

  // Fetch todos when page loads
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const data = await getTodos();
        setTodos(data);
      } catch (error) {
        console.error('Failed to fetch todos', error);
      } finally {
        setInitialLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const handleAddTask = async () => {
    if (!task.trim()) {
      setError('Please enter a task before adding!');

      return;
    }

    try {
      setLoading(true);

      const newTodo = await createTodo({ title: task });

      setTask(''); // clear input
      // Add the new todo to the existing list
      setTodos([...todos, newTodo]);
      setSuccess('Task added successfully!');
    } catch (error) {
      console.error('Failed to create task', error);
      setError('Failed to create task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOnToggle = async (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo._id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );

    try {
      const todo = todos.find(t => t._id === id);
      if (!todo) return;

      await updateTodo(id, { completed: !todo.completed });
    } catch (error) {
      console.error('Failed to update todo', error);
      setError('Failed to update task. Please try again.');
    }
  };

  const handleEditTask = (id: string) => {
    const todo = todos.find(t => t._id === id);
    if (todo) {
      setEditingTodo(todo);
      setEditTitle(todo.title);
      setEditDialogOpen(true);
    }
  };

  const handleEditSubmit = async () => {
    if (!editingTodo || !editTitle.trim()) return;

    try {
      await updateTodo(editingTodo._id, { title: editTitle });

      setTodos(prev =>
        prev.map(todo =>
          todo._id === editingTodo._id
            ? { ...todo, title: editTitle }
            : todo
        )
      );

      setSuccess('Task updated successfully!');
      setEditDialogOpen(false);
      setEditingTodo(null);
      setEditTitle('');
    } catch (error) {
      console.error('Failed to update task', error);
      setError('Failed to update task. Please try again.');
    }
  };

  const handleDeleteTask = (id: string) => {
    setDeletingTodoId(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingTodoId) return;

    try {
      await deleteTodo(deletingTodoId);

      setTodos(prev => prev.filter(todo => todo._id !== deletingTodoId));
      setSuccess('Task deleted successfully!');
      setDeleteDialogOpen(false);
      setDeletingTodoId(null);
    } catch (error) {
      console.error('Failed to delete task', error);
      setError('Failed to delete task. Please try again.');
    }
  };

  // Show full-screen loading state while fetching initial todos
  if (initialLoading) {
    return <LoadingState message="Loading your tasks..." />;
  }

  return (
    <div className="p-6">
      {success && (
        <div className="mb-6">
          <SuccessNotification
            message={success}
            onDismiss={() => setSuccess(null)}
          />
        </div>
      )}
      {error && (
        <div className="mb-6">
          <ErrorNotification
            error={error}
            onDismiss={() => setError(null)}
          />
        </div>
      )}
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-4">
          <Label className="text-2xl font-semibold">
            To Do List
          </Label>
          <p className="mt-1 text-sm text-muted-foreground">
            Stay organized and get things done
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Input
            type="text"
            placeholder="Add a new task..."
            className="flex-1"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
          />

          <Button
            type="button"
            variant="green"
            size="default"
            className="cursor-pointer whitespace-nowrap"
            onClick={handleAddTask}
            disabled={loading}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center min-h-64">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="mt-6">
          <CheckboxList
            items={todos}
            onToggle={handleOnToggle}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        </div>
      )}

      <FormDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        icon={Pencil}
        iconClassName="text-green-600"
        iconBgClassName="bg-green-100"
        title="Edit Task"
        description="You are about to edit this task"
        submitText="Edit"
        onSubmit={handleEditSubmit}
      >
        <input
          type="text"
          placeholder="Task title"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </FormDialog>

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Task"
        description="Are you sure you want to delete this item? This cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDeleteConfirm}
        variant="destructive"
      />
    </div>
  );
};
