const App = require('./framework/app');
const { bodyParser, logger } = require('./framework/middleware');
const errorHandler = require('./framework/error');
const movieRoutes = require('./routes/movies');

const app = new App();

app.use(logger);
app.use(bodyParser);
//app.use(errorHandler);

app.get('/movies', movieRoutes.getAll);
app.get('/movies/:id', movieRoutes.getOne);
app.post('/movies', movieRoutes.create);
app.put('/movies/:id', movieRoutes.update);
app.patch('/movies/:id', movieRoutes.patch);
app.delete('/movies/:id', movieRoutes.delete);

process.on('uncaughtException', (err) => {
    console.error('КРИТИЧЕСКАЯ ОШИБКА:', err.message);
});

process.on('unhandledRejection', (err) => {
    console.error('НЕОБРАБОТАННЫЙ ПРОМИС:', err.message);
});

const PORT = process.env.PORT || 3000;

try {
    const server = app.listen(PORT, () => {
        console.log('\n' + '='.repeat(60));
        console.log(` СЕРВЕР ЗАПУЩЕН НА ПОРТУ ${PORT}`);
        console.log('='.repeat(60));
        console.log('\n  КИНОАФИША API:');
        console.log('   GET    /movies          - все сеансы');
        console.log('   GET    /movies/:id      - один сеанс');
        console.log('   POST   /movies          - создать сеанс');
        console.log('   PUT    /movies/:id      - полное обновление');
        console.log('   PATCH  /movies/:id      - частичное обновление');
        console.log('   DELETE /movies/:id      - удалить сеанс');
        console.log('\n НЕИДЕМПОТЕНТНЫЙ PATCH:');
        console.log('   PATCH /movies/:id { "buyTicket": true } - купить билет');
        console.log('='.repeat(60) + '\n');
    });
    
    server.on('error', (err) => {
        console.error('Ошибка сервера:', err.message);
    });
    
} catch (err) {
    console.error('Ошибка запуска:', err.message);
}