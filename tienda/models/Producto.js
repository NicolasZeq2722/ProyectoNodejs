const { default: mongoose } = require('mongoose');

const ProductoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        minlength: [3, 'El nombre debe tener minimo 3 caracteres ']
    }, 
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    categoria: {
        type: String,
        required: [true, 'La categoria es obligatoria'],
        enum: {
            values: ['Electronica', 'Ropa', 'Hogar', 'Juguetes'],
            messsage: 'La categoria no es valida'
        },
    },
    stock: {
        type: Number,
        default: 0,
        min: [0, 'El stock no puede ser negativo']
    }
});

module.exports = mongoose.model('Producto', ProductoSchema);