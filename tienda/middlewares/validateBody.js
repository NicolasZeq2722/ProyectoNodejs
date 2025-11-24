module.exports = function validateBody(requiredFields = []) {
    return (req, res, next) => {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(500).json({error: 'Body vacio'});
        }

        for (const field of requiredFields) {
        if (req.body[field] === undefined || req.body[field] == null || req.body[field] === '') {
            return res.status(400).json({ error: `Falta el campo requerido: ${field}` });
        }
    }

      next();
    }; 
};