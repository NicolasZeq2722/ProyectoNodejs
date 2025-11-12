const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/tareas', (req, res) => {
    const data = fs.readFileSync('tareas.json', 'utf-8');
    const tareas = JSON.parse(data);
    res.json(tareas);
});

app.get('/tareas/buscar/:nombre', (req, res) => {
    const nombreBuscado = req.params.nombre.toLowerCase();

    const data = fs.readFileSync('tareas.json', 'utf-8');
    const tareas = JSON.parse(data);

    const nombre = tareas.find(t => t.nombre.toLowerCase() === nombreBuscado);

    if(!nombre){
        return res.status(404).send('Tarea no encontrada');
    }

    res.json(nombre);
})

app.post('/tareas', (req, res) => {
    const {nombre, descripcion} = req.body;

    if (!nombre || !descripcion) {
        return res.status(404).send('Debe ingresar nombre y descripcin');
    }

    const data = fs.readFileSync('tareas.json', 'utf-8');
    const tareas = JSON.parse(data);

    const nuevaTarea = {
        id:  tareas.length + 1, nombre, descripcion};
    tareas.push(nuevaTarea);

    fs.writeFileSync('tareas.json', JSON.stringify(tareas, null, 2));
    res.send(`Tarea ${nombre} agregada correctamente`);
});

app.put('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const {nombre, descripcion} = req.body;

    const data = fs.readFileSync('tareas.json', 'utf8');
    let tareas = JSON.parse(data);

    const buscarIndex = tareas.findIndex(t => t.id === id);
    if (buscarIndex === -1) {
        return res.status(404).send('Tarea no encontrada');
    }

    tareas[tareas] = {
        ...tareas[buscarIndex],
        nombre: nombre || tareas[buscarIndex].nombre,
        descripcion: descripcion || tareas[buscarIndex].descripcion
    };

    fs.writeFileSync('tareas.json', JSON.stringify(tareas, null, 2));
    res.send(`Tarea ${nombre} actualizada correctamente`);
});

app.delete('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    const data = fs.readFileSync('tareas.json', 'utf8');
    let tareas = JSON.parse(data);

    tareas = tareas.filter(t => t.id !== id);
    fs.writeFileSync('tareas.json', JSON.stringify(tareas, null, 2));

    res.send(`Tarea con id ${id} eliminada correctamente`);
});

app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ' + PORT);
})