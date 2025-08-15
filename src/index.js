const express = require('express');
const routes = require('./routes');  // <— IMPORTA LAS RUTAS

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());     // Para leer JSON del body
app.use('/api', routes);     // <— MONTA LAS RUTAS BAJO /api

// Ruta básica de salud
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Servicio activo' });
});

// 404 genérico
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
