const express = require('express');
const app = express();
const PORT = 3000;

//Rutas dia 1
app.get('/', (req, res) => {
    res.send('¡Bienvenido a tu primer servidor con Node.js y Express!');
});
//Ruta /Saludo
app.get('/saludo', (req, res) => {
    res.send('¡Hola Nicolas, buen trabajo con Express!')
});
//Ruta /Fecha
app.get('/fecha', (req, res) => {
    const fecha = new Date();
    res.send(`Fecha actual: ${fecha.toLocaleDateString()}`);
});
//Ruta /ayuda
app.get('/ayuda', (req, res) => {
    res.send('Lista disponible de rutas: /, /saludo, /fecha, /ayuda');
});



//Rutas dia 3

app.use(express.json());


app.get('/usuario', (req, res) => {
    res.send('Obteniendo informacion del usuario. . .');
});

app.post('/usuario', (req, res) => {
    const {nombre, edad} = req.body;
    res.send(`Usuario ${nombre} de ${edad} años creado exitosamente.`);
});

app.put('/usuario', (req, res) => {
    res.send('Actualizando informacion del usuario. . .');
});

app.delete('/usuario', (req, res) => {
    res.send('Eliminando usuario. . .');
});


app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});






