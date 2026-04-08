import { API_URL } from "../constants/api";

export type Task = {
    id: number;
    title: string;
    description?: string;
    completed?: boolean;
    due_date?: string;
};

export const getTasks = async () => {
    const res = await fetch(API_URL);
    return res.json();
};

export const addTask = async (title: string) => {
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
    });
};

export const updateTask = async (id: number, title: string, completed: boolean, due_date?: string) => {
    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, completed, due_date }),
    });
};

export const deleteTask = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};