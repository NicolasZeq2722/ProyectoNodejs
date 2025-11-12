const express = require('express');
const fs = require('fs').promises;

const app = express();
const PORT = 3000;


app.use(express.json());


async function leerTareas() {
    const data = await fs.readFile('tareas.json', 'utf-8');
    return JSON.parse(data);
}

async function guardarTareas(tareas) {
    await fs.writeFile('tareas.json', JSON.stringify(tareas, null, 2));
}

app.get('/tareas', async (req, res) => {
    try {
        const tareas = await leerTareas();
        res.json(tareas);
    } catch(error) {
        res.status(500).json({error: "Error al leer tareas"});
    }
});


app.get('/tareas/buscar/:nombre', async (req, res) => {
    try {
        const nombreBuscado = req.params.nombre.toLowerCase();
        const tareas = await leerTareas();
        const tareaEncontrada = tareas.find(t => t.nombre.toLowerCase() === nombreBuscado);

        if(!tareaEncontrada) {
        return res.status(404).json({ error: 'Tarea no encontrada'});
    }

    res.json(tareaEncontrada);

    } catch(error) {
        res.status(500).json({ error:'Error al buscar la tarea' });
    }
});


app.post('/tareas', async (req, res) => {
    try {
        const {nombre, descripcion} = req.body;

        if(!nombre || !descripcion) {
            return res.status(400).json({error: 'Debe ingresar el nombre y descripcion'});
        }

        const tareas = await leerTareas();
        const nuevaTarea = {id: tareas.length + 1, nombre, descripcion};
        tareas.push(nuevaTarea);

        await guardarTareas(tareas);
        res.status(201).json({ mensaje: `Tarea ${nombre} ha sido creada exitosamente`});
    } catch (error) {
        res.status(500).json({error: 'Error al crear la tarea'});
    }
});


app.put('/tareas/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const {nombre, descripcion} = req.body;

        const tareas = await leerTareas();
        const index = tareas.findIndex(t => t.id === id);

        if (index === -1) {
        return res.status(404).json({error: 'Tarea no encontrada'});
        };

        tareas[index] = {
            ...tareas[index],
            nombre: nombre || tareas[index].nombre,
            descripcion: descripcion || tareas[index].descripcion,
        }

        await guardarTareas(tareas);
        res.json({ mensaje: `Tarea con id ${id} actualizada correctamente`});
    }
    catch(error) {
        res.status(500).json({ error: 'Error al actualizar la tarea'});
    }
});


app.delete('/tareas/:id', async (req,res) => {
    try {
        const id = parseInt(req.params.id);
        let tareas = await leerTareas();

        tareas = tareas.filter(t => t.id === id);
        await guardarTareas(tareas);

        res.json({ mensaje: `Tarea con id ${id} eliminada correctamente`});
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar la tarea'});
    };
});


app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});