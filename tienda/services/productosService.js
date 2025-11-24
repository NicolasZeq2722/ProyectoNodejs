const fs = require("fs").promises;

const ruta = "productos.json";

async function leerArchivo() {
    const data = await fs.readFile(ruta, "utf-8");
    return JSON.parse(data);
}

async function escribirArchivo(productos) {
    await fs.writeFile(ruta, JSON.stringify(productos, null, 2));
}

module.exports = {

    async obtenerTodos() {
        return await leerArchivo();
    },

    async obtenerPorId(id) {
        const productos = await leerArchivo();
        return productos.find(p => p.id === id);
    },

    async crear(data) {
        const productos = await leerArchivo();

        const nuevoProducto = {
            id: Math.max(...productos.map(p => p.id), 0) + 1,
            ...data
        };

        productos.push(nuevoProducto);
        await escribirArchivo(productos);

        return nuevoProducto;
    },

    async actualizar(id, data) {
        const productos = await leerArchivo();
        const index = productos.findIndex(p => p.id === id);

        if (index === -1) return null;

        productos[index] = { ...productos[index], ...data };
        await escribirArchivo(productos);

        return productos[index];
    },

    async eliminar(id) {
        const productos = await leerArchivo();
        const existe = productos.some(p => p.id === id);

        if (!existe) return null;

        const nuevos = productos.filter(p => p.id !== id);
        await escribirArchivo(nuevos);

        return true;
    }
};
