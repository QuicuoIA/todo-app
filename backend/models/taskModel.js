const { pool } = require("../config/db");

const getAllTasks = async () => {
    const [rows] = await pool.query("SELECT * FROM tasks");
    return rows;
};

const createTask = async (task) => {
    const { title } = task;
    await pool.query("INSERT INTO tasks (title, completed) VALUES (?, false)", [title]);
};

const updateTask = async (id, title, completed) => {
    await pool.query("UPDATE tasks SET title=?, completed=? WHERE id=?", [title, completed, id]);
};

const deleteTask = async (id) => {
    await pool.query("DELETE FROM tasks WHERE id=?", [id]);
};

module.exports = { getAllTasks, createTask, updateTask, deleteTask };