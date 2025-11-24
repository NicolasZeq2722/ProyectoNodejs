const sanitizeString = (str) => {
    if (typeof str !== 'String') return str;

    return str
        .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
        .replace(/<\/?[^>]+(>|$)/g, '')
        .trim()
        .replace(/\s+/g, ' ')
};

module.exports = function sanitizeBody (req, res, next) {
    if (!req.body) return next();

    const clean = {};
    for (const [k, v] of Object.entries(req.body)) {
          if (typeof v === 'string') clean[k] = sanitizeString(v);
          else if (Array.isArray(v)) clean[k] = v.map(item => typeof item === 'string' ? sanitizeString(item) : item);
          else clean[k] = v;
    }
    req.body = clean;
    next();
};