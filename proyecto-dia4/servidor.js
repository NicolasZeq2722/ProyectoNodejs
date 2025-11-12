const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/productos', (req, res) => {
    const data = fs.readFileSync('productos.json', 'utf8');
    const productos = JSON.parse(data);
    res.json(productos);
});

app.get('/productos/:nombre', (req, res) => {
    const nombre = req.params.nombre.toLowerCase();

    const data = fs.readFileSync('productos.json', 'utf-8');
    const productos = JSON.parse(data);

    if (!nombre) {
        return res.status(404).send('Producto no encontrado');
    }

    const productofiltrado = productos.filter(p => p.nombre.toLowerCase());
    res.json(productofiltrado);

});

app.post('/productos', (req, res) => {
    const {nombre, precio} = req.body;

    if (!nombre || !precio) {
        return res.status(400).send('Debe ingresar nombre y precio');
    }

    const data = fs.readFileSync('productos.json', 'utf-8');
    const productos = JSON.parse(data);

    const nuevoProducto = {
        id:  productos.length + 1, nombre, precio };
    productos.push(nuevoProducto);
    

    fs.writeFileSync('productos.json', JSON.stringify(productos, null, 2));
    res.send(`Producto ${nombre} agregado correctamente`);

});

app.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const {nombre, precio} = req.body;

    const data = fs.readFileSync('productos.json', 'utf-8');
    let productos = JSON.parse(data);
    
    const index = productos.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).send('Producto no encontrado');
    }

    productos[index] = {id, nombre, precio};
    fs.writeFileSync('productos.json', JSON.stringify(productos, null, 2));

    res.send(`Producto con id ${id} actualizado correctamente`);
});

app.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const data = fs.readFileSync('productos.json', 'utf-8');
    let productos = JSON.parse(data);

    productos = productos.filter(p => p.id !== id);
    fs.writeFileSync('productos.json', JSON.stringify(productos, null, 2));

    res.send(`Producto con id ${id} eliminado correctmante`);
});


app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ' + PORT);
});