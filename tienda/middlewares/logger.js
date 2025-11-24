module.exports = function validarProducto(req, res, next) {
    const { nombre } = req.body;
    if (!nombre) {
        return res.status(400).json({ error: "El nombre es obligatorio" });
    }
    next();
};
