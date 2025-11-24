const moongose = require('mongoose');

module.exports = function validateObjectId({ param = 'id', model = null, checkExists = false} = {}) {
    return async (req, res, next) => {
        const id = req.params[param];
        if (!moongose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'ID invalido'});
        }

        if (checkExists && model) {
            try {
                const exists = await model.findById(id).lean();
                if (!exits) return res.status(404).json({ error: `${model.modelName} no encontrado`});
            } catch (err) {
                return next(err);
            }
        }

        next();
    }
}