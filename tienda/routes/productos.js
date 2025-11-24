const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');

const ValidateBody = require('../middlewares/validateBody');
const sanitizeBody = require('../middlewares/sanitizeBody');
const validateObjectId = require('../middlewares/validateObjectId');


router.post('/', ValidateBody(['nombre', 'precio']), sanitizeBody, async (req, res, next) => {
    try {
        const nuevoProducto = await Producto.create(req.body);
        return res.success(nuevoProducto);
    } catch (error) {
        next(error);
    }
});


router.get('/', async (req, res, next) => {
    try {
        const productos = await Producto.find();
        res.success(productos);
    } catch (error) {
        next(error);
    }
});


router.get('/:id', validateObjectId({ param: 'id', model: Producto, checkExists: true}), async (req, res, next) => {
    try {
         const producto = req.entity;
         return res.success(producto);
        }   catch (error) {
        next(error);
    }
});


router.put('/:id', validateObjectId({ param: 'id', model: Producto, checkExists: true}), async (req, res, next) => {
    try {
        const actualizarProducto = await Producto.findByIdAndUpdate(req.params.id, req.body, {new: true});
        return res.success(actualizarProducto);
    } catch (error) {
        next(error);
    }
});


router.delete(
    '/:id',
    validateObjectId({ param: 'id', model: Producto, checkExists: true }),
    async (req, res, next) => {
        try {
            await Producto.findByIdAndDelete(req.params.id);
            return res.success({ mensaje: 'Producto eliminado' });
        } catch (error) {
            next(error);
        }
    }
);

module.exports = router;