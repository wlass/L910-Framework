function bodyParser(req, res, next) {
    let body = '';
    
    req.req.on('data', chunk => {
        body += chunk;
    });
    
    req.req.on('end', () => {
        try {
            req.body = body ? JSON.parse(body) : {};
        } catch (e) {
            req.body = {};
        }
        next();
    });
}

function logger(req, res, next) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
}

module.exports = { bodyParser, logger };