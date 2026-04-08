const model = require("../models/taskModel");

const getTasks = async (req, res) => {
    const data = await model.getAllTasks();
    res.json(data);
};

const createTask = async (req, res) => {
    try {
        await model.createTask(req.body);
        res.status(201).json({ message: "Created" });
    } catch (error) {
        console.error(error); // Esto te dirá el error real en la terminal
        res.status(500).json({ error: "Error al conectar con la base de datos" });
    }
};

const updateTask = async (req, res) => {
    try {
        await model.updateTask(req.params.id, req.body.title, req.body.completed);
        res.json({ message: "Updated" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al conectar con la base de datos" });
    }
};

const deleteTask = async (req, res) => {
    try {
        await model.deleteTask(req.params.id);
        res.json({ message: "Deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al conectar con la base de datos" });
    }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };