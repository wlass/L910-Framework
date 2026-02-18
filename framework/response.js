class Response {
    constructor(res) {
        this.res = res;
        this.statusCode = 200;
    }

    status(code) {
        this.statusCode = code;
        return this;
    }

    send(data) {
        this.res.writeHead(this.statusCode, { 'Content-Type': 'text/plain' });
        this.res.end(String(data));
    }

    json(data) {
        this.res.writeHead(this.statusCode, { 'Content-Type': 'application/json' });
        this.res.end(JSON.stringify(data));
    }
}

module.exports = Response;