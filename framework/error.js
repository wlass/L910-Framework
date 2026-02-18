function errorHandler(err, req, res, next) {
    console.error('Ошибка:', err.message);
    
    try {
        if (res && typeof res.status === 'function') {
            res.status(500).json({ 
                error: 'Внутренняя ошибка сервера',
                message: err.message 
            });
        } 
        else if (res && res.res && typeof res.res.writeHead === 'function') {
            res.res.writeHead(500, { 'Content-Type': 'application/json' });
            res.res.end(JSON.stringify({ 
                error: 'Внутренняя ошибка сервера',
                message: err.message 
            }));
        }
        else {
            console.error('Не могу отправить ответ, но ошибка:', err.message);
        }
    } catch (e) {
        console.error('Сам обработчик ошибок упал:', e.message);
    }
}

module.exports = errorHandler;