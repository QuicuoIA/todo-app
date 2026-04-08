const pool = require("../config/db"); // Conexión a MySQL

// SELECT: Obtener todo
const getAllTasks = async () => {
    // Usamos await porque la DB tarda un poco en responder
    const [rows] = await pool.query("SELECT * FROM tasks");
    return rows; // Devuelve las filas encontradas
};

// UPDATE: Modificar registro
const updateTask = async (id, title, description, completed, due_date) => {
    // Usamos '?' (placeholders) para evitar que nos hackeen con SQL Injection
    const sql = "UPDATE tasks SET title=?, description=?, completed=?, due_date=? WHERE id=?";
    const values = [title, description, completed, due_date, id];
    
    await pool.query(sql, values); // Ejecuta la sentencia en la base de datos
};

// DELETE: Borrar registro
const deleteTask = async (id) => {
    await pool.query("DELETE FROM tasks WHERE id=?", [id]);
};

module.exports = { getAllTasks, updateTask, deleteTask };