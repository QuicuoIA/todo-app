const model = require("../models/taskModel");

const getTasks = async (req, res) => {
    const data = await model.getAllTasks();
    res.json(data);
};

const createTask = async (req, res) => {
    await model.createTask(req.body);
    res.json({ message: "Created" });
};

const updateTask = async (req, res) => {
    await model.updateTask(req.params.id, req.body.title, req.body.completed);
    res.json({ message: "Updated" });
};

const deleteTask = async (req, res) => {
    await model.deleteTask(req.params.id);
    res.json({ message: "Deleted" });
};

module.exports = { getTasks, createTask, updateTask, deleteTask };