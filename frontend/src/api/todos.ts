import axios from 'axios';

import type { CheckboxItem } from '../types/checkbox';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Create a new item
 */
export const createTodo = async (payload: { title: string; }): Promise<CheckboxItem> => {
  const response = await api.post<CheckboxItem>(
    '/api/todos',
    payload
  );

  return response.data;
};

/**
 * Read all items
 */
export const getTodos = async (): Promise<CheckboxItem[]> => {
  const response = await api.get<CheckboxItem[]>(
    '/api/todos'
  );

  return response.data;
};

/**
 * Update an item
 */
export const updateTodo = async (
  id: string,
  payload: Partial<Pick<CheckboxItem, 'title' | 'completed'>>
): Promise<CheckboxItem> => {
  const response = await api.put<CheckboxItem>(
    `/api/todos/${id}`,
    payload
  );

  return response.data;
};

/**
 * Delete an item
 */
export const deleteTodo = async (id: string): Promise<void> => {
  await api.delete(`/api/todos/${id}`);
};
