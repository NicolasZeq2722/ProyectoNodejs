const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para interpretar JSON
app.use(express.json());


app.get('/usuario', (req, res) => {
  res.send('Obteniendo información del usuario...');
});

app.post('/usuario', (req, res) => {
  const { nombre, edad } = req.body;
  res.send(`Usuario ${nombre} de ${edad} años creado exitosamente`);
});

app.put('/usuario', (req, res) => {
  res.send('Actualizando usuario existente...');
});

app.delete('/usuario', (req, res) => {
  res.send('Eliminando usuario...');
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
