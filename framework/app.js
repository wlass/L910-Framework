const http = require('http');
const Request = require('./request');
const Response = require('./response');
const Router = require('./router');

class App {
    constructor() {
        this.router = new Router();
    }

    use(mw) {
        this.router.use(mw);
    }

    get(path, handler) {
        this.router.get(path, handler);
    }

    post(path, handler) {
        this.router.post(path, handler);
    }

    put(path, handler) {
        this.router.put(path, handler);
    }

    patch(path, handler) {
        this.router.patch(path, handler);
    }

    delete(path, handler) {
        this.router.delete(path, handler);
    }

    listen(port, cb) {
        const server = http.createServer((req, res) => {
            const frameworkReq = new Request(req);
            const frameworkRes = new Response(res);
            this.router.handle(frameworkReq, frameworkRes);
        });
        
        server.listen(port, cb);
        return server;
    }
}

module.exports = App;