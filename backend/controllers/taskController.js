const model = require("../models/taskModel");

// Función para obtener la lista (READ)
const getTasks = async (req, res) => {
    try {
        const data = await model.getAllTasks(); // Pide datos al modelo
        res.json(data); // Envía los datos como respuesta
    } catch (error) {
        res.status(500).json({ error: "Error de servidor" }); // Error 500 si algo falla
    }
};

// Función para editar (UPDATE)
const updateTask = async (req, res) => {
    try {
        const { title, description, completed, due_date } = req.body; // Extrae datos del cuerpo
        // Manda el ID de la URL y los datos nuevos al modelo
        await model.updateTask(req.params.id, title, description, completed, due_date);
        res.json({ message: "Actualizado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar" });
    }
};

module.exports = { getTasks, updateTask, /* ... las demás funciones */ };