
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/taskController");

// Definición de Endpoints (Rutas)
router.get("/tasks", ctrl.getTasks);             // Traer todas
router.get("/tasks/:id", ctrl.getTaskById);      // Traer solo una (por ID)
router.post("/tasks", ctrl.createTask);          // Crear nueva
router.put("/tasks/:id", ctrl.updateTask);       // Editar una existente
router.delete("/tasks/:id", ctrl.deleteTask);    // Borrar una

module.exports = router;