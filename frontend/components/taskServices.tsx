import { API_URL } from "../constants/api";

export type Task = {
  id: number;
  title: string;
  description?: string;
  completed: boolean | number;
};

export const getTasks = async (): Promise<Task[]> => {
  const res = await fetch(API_URL);
  return await res.json();
};

export const addTask = async (title: string, description?: string): Promise<void> => {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      description: description ?? null,
      completed: 0, 
    }),
  });
};

export const updateTask = async (
  id: number,
  title: string,
  description: string,
  completed: boolean | number 
): Promise<void> => {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      description: description,
      completed: completed ? 1 : 0, 
    }),
  });
};

export const deleteTask = async (id: number): Promise<void> => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};