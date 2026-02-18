class Router {
    constructor() {
        this.routes = {
            GET: {},
            POST: {},
            PUT: {},
            PATCH: {},
            DELETE: {}
        };
        this.middlewares = [];
    }

    use(fn) {
        this.middlewares.push(fn);
    }

    get(path, handler) {
        this.routes.GET[path] = handler;
    }

    post(path, handler) {
        this.routes.POST[path] = handler;
    }

    put(path, handler) {
        this.routes.PUT[path] = handler;
    }

    patch(path, handler) {
        this.routes.PATCH[path] = handler;
    }

    delete(path, handler) {
        this.routes.DELETE[path] = handler;
    }

    _matchRoute(path, method) {
        if (this.routes[method] && this.routes[method][path]) {
            return { handler: this.routes[method][path], params: {} };
        }

        if (this.routes[method]) {
            for (let routePath in this.routes[method]) {
                if (routePath.includes(':')) {
                    const routeParts = routePath.split('/');
                    const pathParts = path.split('/');
                    
                    if (routeParts.length === pathParts.length) {
                        const params = {};
                        let match = true;
                        
                        for (let i = 0; i < routeParts.length; i++) {
                            if (routeParts[i].startsWith(':')) {
                                params[routeParts[i].substring(1)] = pathParts[i];
                            } else if (routeParts[i] !== pathParts[i]) {
                                match = false;
                                break;
                            }
                        }
                        
                        if (match) {
                            return { handler: this.routes[method][routePath], params };
                        }
                    }
                }
            }
        }
        return null;
    }

    handle(req, res) {
        let index = 0;
        
        const next = () => {
            if (index < this.middlewares.length) {
                const middleware = this.middlewares[index++];
                middleware(req, res, next);
            } else {
                const route = this._matchRoute(req.pathname, req.method);
                if (route) {
                    req.params = route.params;
                    try {
                        route.handler(req, res);
                    } catch (err) {
                        console.error('Ошибка в обработчике:', err);
                        res.status(500).json({ error: 'Внутренняя ошибка' });
                    }
                } else {
                    res.status(404).json({ error: 'Маршрут не найден' });
                }
            }
        };
        
        next();
    }
}

module.exports = Router;