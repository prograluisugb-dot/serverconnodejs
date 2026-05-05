const express = require('express');
const app = express();
app.use(express.json());

let estudiantes = [
{ id: 1, nombre: 'Carlos', edad: 20, curso: 'JavaScript' },
{ id: 2, nombre: 'Ana', edad: 22, curso: 'React' },
{ id: 3, nombre: 'Luis', edad: 19, curso: 'JavaScript' },
{ id: 4, nombre: 'Maria', edad: 21, curso: 'Node.js' }
];

// Todos los estudiantes (con filtros opcionales)
app.get('/api/estudiantes', (req, res) => {
let resultado = [...estudiantes];

// Filtrar por curso (ej: ?curso=JavaScript)
if (req.query.curso) {
resultado = resultado.filter(e => e.curso === req.query.curso);
}

// Filtrar por edad mínima (ej: ?edadMin=20)
if (req.query.edadMin) {
resultado = resultado.filter(e => e.edad >= parseInt(req.query.edadMin));
}

// Buscar por nombre (ej: ?buscar=Carlos)
if (req.query.buscar) {
resultado = resultado.filter(e =>
e.nombre.toLowerCase().includes(req.query.buscar.toLowerCase())
);
}

res.json(resultado);
});

// Obtener estudiante por ID
app.get('/api/estudiantes/:id', (req, res) => {
const estudiante = estudiantes.find(e => e.id === parseInt(req.params.id));
if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
res.json(estudiante);
});


app.listen(3000, () => console.log('Filtros API corriendo'));