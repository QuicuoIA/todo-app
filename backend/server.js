const app = require("./app"); // Importa la configuración de app.js

const PORT = 3000; // Define el puerto de comunicación

app.listen(PORT, '0.0.0.0', () => { // Escuchar en todas las interfaces de red
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});