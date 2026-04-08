const app = require("./app"); // Importa la configuración de app.js

const PORT = 3000; // Define el puerto de comunicación

// Inicia el servidor y se queda escuchando peticiones
app.listen(PORT, () => {
    // Este mensaje confirma que todo está corriendo bien
    console.log(`Servidor ejecutándose en: http://localhost:${PORT}`);
});