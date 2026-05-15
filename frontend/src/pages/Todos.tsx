import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../api/todos';
import { Todo, TodoCreate } from '../types';
import TodoItem from '../components/TodoItem';
import LoadingSpinner from '../components/LoadingSpinner';
import Navbar from '../components/Navbar';

const Todos: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { token, verifyToken } = useAuth();

  useEffect(() => {
    const loadTodos = async () => {
      if (!token) return;
      try {
        const valid = await verifyToken();
        if (!valid) return;
        const data = await fetchTodos();
        setTodos(data);
      } catch (err: any) {
        setError(err.response?.data?.detail || 'Failed to load todos');
      } finally {
        setLoading(false);
      }
    };
    loadTodos();
  }, [token, verifyToken]);

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      const todoData: TodoCreate = {
        title: title.trim(),
        description: description.trim() || null,
        completed: false
      };
      const newTodo = await createTodo(todoData);
      setTodos([newTodo, ...todos]);
      setTitle('');
      setDescription('');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to add todo');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleComplete = async (id: number, completed: boolean) => {
    try {
      const updated = await updateTodo(id, { completed });
      setTodos(todos.map(todo => (todo.id === id ? updated : todo)));
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to update todo');
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to delete todo');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white rounded shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">My Tasks</h2>
          {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</div>}
          <form onSubmit={handleAddTodo} className="mb-6">
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
            >
              {submitting ? 'Adding...' : 'Add Task'}
            </button>
          </form>
          {todos.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No tasks yet. Add one above!</p>
          ) : (
            <ul>
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggleComplete}
                  onDelete={handleDeleteTodo}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Todos;
