const model = require("../models/taskModel");

// 1. READ: Obtener lista completa
const getTasks = async (req, res) => {
    try {
        const data = await model.getAllTasks();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener tareas" });
    }
};

// 2. READ INDIVIDUAL: REQUERIMIENTO DE LA RÚBRICA
const getTaskById = async (req, res) => {
    try {
        const task = await model.getTaskById(req.params.id);
        if (!task) return res.status(404).json({ error: "Tarea no encontrada" });
        res.json(task);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener la tarea" });
    }
};

// 3. CREATE: Crear nueva tarea
const createTask = async (req, res) => {
    try {
        const id = await model.createTask(req.body);
        res.status(201).json({ id, message: "Created" });
    } catch (error) {
        res.status(500).json({ error: "Error al crear tarea" });
    }
};

// 4. UPDATE: Modificar tarea (y cambiar estado 'completed')
const updateTask = async (req, res) => {
    try {
        const { title, description, completed, due_date } = req.body;
        await model.updateTask(req.params.id, title, description, completed, due_date);
        res.json({ message: "Updated" });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar" });
    }
};

// 5. DELETE: Eliminar tarea
const deleteTask = async (req, res) => {
    try {
        await model.deleteTask(req.params.id);
        res.json({ message: "Deleted" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar" });
    }
};

// Exportamos TODAS las funciones para que el enrutador las encuentre
module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };