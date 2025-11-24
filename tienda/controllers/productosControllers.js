const productosService = require("../services/productosService");

module.exports = {

    async obtenerProductos(req, res) {
        try {
            const productos = await productosService.obtenerTodos();
            res.json(productos);
        } catch (error) {
            res.status(500).json({ error: "Error del servidor" });
        }
    },

    async obtenerProductoPorId(req, res) {
        try {
            const id = parseInt(req.params.id);
            const producto = await productosService.obtenerPorId(id);

            if (!producto) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }

            res.json(producto);
        } catch (error) {
            res.status(500).json({ error: "Error del servidor" });
        }
    },

    async crearProducto(req, res) {
        try {
            const nuevo = await productosService.crear(req.body);
            res.status(201).json({ mensaje: "Producto creado", data: nuevo });
        } catch (error) {
            res.status(500).json({ error: "Error del servidor" });
        }
    },

    async actualizarProducto(req, res) {
        try {
            const id = parseInt(req.params.id);
            const actualizado = await productosService.actualizar(id, req.body);

            if (!actualizado) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }

            res.json({ mensaje: "Producto actualizado", data: actualizado });
        } catch (error) {
            res.status(500).json({ error: "Error del servidor" });
        }
    },

    async eliminarProducto(req, res) {
        try {
            const id = parseInt(req.params.id);
            const eliminado = await productosService.eliminar(id);

            if (!eliminado) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }

            res.json({ mensaje: "Producto eliminado", data: eliminado });
        } catch (error) {
            res.status(500).json({ error: "Error del servidor" });
        }
    }
};
