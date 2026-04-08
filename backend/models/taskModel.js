const pool = require("../config/db"); // Quitamos las llaves si en db.js exportaste el pool directo

const getAllTasks = async () => {
    const [rows] = await pool.query("SELECT * FROM tasks");
    return rows;
};

// REQUERIMIENTO: Leer una sola tarea
const getTaskById = async (id) => {
    const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
    return rows[0];
};

const createTask = async (task) => {
    const { title, description, due_date } = task;
    const [result] = await pool.query(
        "INSERT INTO tasks (title, description, completed, due_date) VALUES (?, ?, 0, ?)", 
        [title, description, due_date]
    );
    return result.insertId;
};

const updateTask = async (id, title, description, completed, due_date) => {
    await pool.query(
        "UPDATE tasks SET title=?, description=?, completed=?, due_date=? WHERE id=?", 
        [title, description, completed, due_date, id]
    );
};

const deleteTask = async (id) => {
    await pool.query("DELETE FROM tasks WHERE id=?", [id]);
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };