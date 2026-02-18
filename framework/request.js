class Request {
    constructor(req) {
        this.req = req;
        this.method = req.method;
        this.url = req.url;
        this.headers = req.headers;
        this.params = {};
        this.query = {};
        this.body = null;
        
        const fullUrl = `http://${req.headers.host || 'localhost'}${req.url}`;
        const parsed = new URL(fullUrl);
        this.pathname = parsed.pathname;
        
        parsed.searchParams.forEach((value, key) => {
            this.query[key] = value;
        });
    }
}

module.exports = Request;