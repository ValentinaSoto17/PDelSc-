const express = require('express');
const app = express();
const PORT = 3000;

// Carpeta pública
app.use(express.static('public'));

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});