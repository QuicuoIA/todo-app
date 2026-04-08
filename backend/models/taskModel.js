const pool = require("../config/db");

// SELECT: Obtener todo
const getAllTasks = async () => {
    const [rows] = await pool.query("SELECT * FROM tasks");
    return rows;
};

// REQUERIMIENTO: Leer una sola tarea (FALTABA ESTA)
const getTaskById = async (id) => {
    const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
    return rows[0];
};

// CREATE: Insertar nueva tarea (FALTABA ESTA)
const createTask = async (task) => {
    const { title, description, due_date } = task;
    const [result] = await pool.query(
        "INSERT INTO tasks (title, description, completed, due_date) VALUES (?, ?, 0, ?)", 
        [title, description, due_date]
    );
    return result.insertId;
};

// UPDATE: Modificar registro
const updateTask = async (id, title, description, completed, due_date) => {
    const sql = "UPDATE tasks SET title=?, description=?, completed=?, due_date=? WHERE id=?";
    const values = [title, description, completed, due_date, id];
    await pool.query(sql, values);
};

// DELETE: Borrar registro
const deleteTask = async (id) => {
    await pool.query("DELETE FROM tasks WHERE id=?", [id]);
};

// EXPORTAR TODO (Asegúrate de que estén todas aquí)
module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };