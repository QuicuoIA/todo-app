const express = require("express");
const cors = require("cors"); // Permite que la app del telefono se conecte al servidor
const app = express();
const routes = require("./routes/taskRoutes");

app.use(cors()); // Habilita la seguridad para peticiones externas
app.use(express.json()); // Permite que el servidor entienda datos en formato JSON
app.use("/", routes); // Conecta todas las rutas que definimos

module.exports = app;