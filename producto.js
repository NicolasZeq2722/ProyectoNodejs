const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/producto', (req, res) => {
    res.send('Obteniendo informacion del producto. . .');
});

app.post('/producto', (req, res) => {
    const { nombre, precio } = req.body;
    res.send(`El producto ${nombre} ha sido registrado con el precio ${precio}`);
});

app.put('/producto', (req, res) => {
    res.send('Actualizando producto existente. . .');
});

app.delete('/producto', (req, res) => {
    res.send('Eliminando producto. . .');
});

app.listen(PORT, () => {
    console.log('Servidor escuchando en http://localhost:' + PORT);
})