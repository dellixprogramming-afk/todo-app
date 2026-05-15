import { axiosInstance } from './axiosInstance';
import { Todo, TodoCreate, TodoUpdate } from '../types';

export const fetchTodos = async (): Promise<Todo[]> => {
  const response = await axiosInstance.get<Todo[]>('/todos');
  return response.data;
};

export const createTodo = async (todo: TodoCreate): Promise<Todo> => {
  const response = await axiosInstance.post<Todo>('/todos', todo);
  return response.data;
};

export const updateTodo = async (id: number, todo: TodoUpdate): Promise<Todo> => {
  const response = await axiosInstance.put<Todo>(`/todos/${id}`, todo);
  return response.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/todos/${id}`);
};
