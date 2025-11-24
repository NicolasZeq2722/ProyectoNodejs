// Importacion de modulos
const express = require('express');
const moongose = require('mongoose');
const app = express();
const PORT = 3000;


// Conexion a la base de datos
moongose.connect('mongodb://localhost:27017/tienda_db')
  .then(() => console.log('Conexión a la base de datos MongoDB exitosa'))
  .catch(err => console.log('Error al conectar MongoDB:', err));


//Middlewares internos
app.use(express.json());


// Middlewares personalizados
const responseFormatter = require('./middlewares/responseFormatter');
const errorHandler = require('./middlewares/errorHandler');

app.use(responseFormatter);

const ProductoRoute = require('./routes/productos');
app.use('/productos', ProductoRoute);

app.use(errorHandler);

app.listen(PORT, () =>{
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
