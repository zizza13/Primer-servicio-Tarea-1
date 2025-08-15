const { Router } = require('express');
const router = Router();

// “Base de datos” temporal en memoria (se borra al reiniciar)
let tareas = [
  { id: 1, titulo: 'Aprender Node', done: false },
  { id: 2, titulo: 'Probar en Postman', done: false }
];

// GET /api/tareas  -> listar todas
router.get('/tareas', (req, res) => {
  res.json(tareas);
});

// GET /api/tareas/:id  -> una por id
router.get('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return res.status(404).json({ error: 'No encontrada' });
  res.json(tarea);
});

// POST /api/tareas  -> crear nueva
router.post('/tareas', (req, res) => {
  const { titulo, done = false } = req.body;
  if (!titulo) return res.status(400).json({ error: 'titulo es requerido' });
  const id = tareas.length ? Math.max(...tareas.map(t => t.id)) + 1 : 1;
  const nueva = { id, titulo, done: Boolean(done) };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

module.exports = router;
