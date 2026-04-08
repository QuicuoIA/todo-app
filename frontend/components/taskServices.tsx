import { API_URL } from "../constants/api";

/**
 * Tipo que representa una tarea dentro de la aplicación
 */
export type Task = {
  id: number;              // ID único de la tarea
  title: string;           // Título de la tarea
  description?: string;    // Descripción (opcional)
  completed?: boolean;     // Estado (completada o no)
  due_date?: string;       // Fecha límite (opcional)
};

/**
 * Obtener todas las tareas desde el backend
 */
export const getTasks = async (): Promise<Task[]> => {
  const res = await fetch(API_URL);
  const data = await res.json(); // Agregamos el await aquí
  return data;
};


/**
 * Crear una nueva tarea
 * @param title Título de la tarea
 * @param description Descripción opcional
 */
export const addTask = async (
  title: string,
  description?: string
): Promise<void> => {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      description: description ?? null,
    }),
  });
};

/**
 * Actualizar una tarea existente
 * @param id ID de la tarea
 * @param title Nuevo título
 * @param completed Estado de la tarea
 * @param due_date Fecha límite opcional
 * @param description Descripción opcional
 */
export const updateTask = async (
  id: number,
  title: string,
  completed: boolean,
  due_date?: string,
  description?: string
): Promise<void> => {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      completed,
      due_date: due_date ?? null,
      description: description ?? null,
    }),
  });
};

/**
 * Eliminar una tarea
 * @param id ID de la tarea
 */
export const deleteTask = async (id: number): Promise<void> => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};