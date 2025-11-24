module.exports = function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === 'ValidationError') {
    const details = Object.entries(err.errors).map(([key, e]) => ({
      field: key,
      message: e.message
    }));
    return res.error('Error de validación', 400, { validation: details });
  }

  if (err.name === 'CastError') {
    return res.error('ID no válido', 400);
  }

  // fallback
  return res.error('Error interno del servidor', 500);
};
