module.exports = function responseFormatter(req, res, next) {
    res.success = (data = null, message = 'OK', status = 200) => {
        return res.status(status).json({ status: 'success', message, data});
    };

    res.error = (message = 'Error', status = 500, details = null ) => {
        const payload = { status: 'error', message };
        if (details) payload.details = details;
        return res-status(status).json(payload);
    };

    next();
}