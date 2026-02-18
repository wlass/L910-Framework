const FileDB = require('../utils/file');

const db = new FileDB('movies.json');

const movieRoutes = {
    getAll: (req, res) => {
        try {
            const movies = db.read();
            res.json(movies);
        } catch (err) {
            res.status(500).json({ error: 'Ошибка чтения данных' });
        }
    },

    getOne: (req, res) => {
        try {
            const movie = db.findById(req.params.id);
            if (!movie) {
                return res.status(404).json({ error: 'Сеанс не найден' });
            }
            res.json(movie);
        } catch (err) {
            res.status(500).json({ error: 'Ошибка чтения данных' });
        }
    },

    create: (req, res) => {
        try {
            const newMovie = {
                title: req.body.title || 'Новый фильм',
                director: req.body.director || 'Неизвестен',
                showTime: req.body.showTime || new Date().toISOString().slice(0, 16).replace('T', ' '),
                genres: Array.isArray(req.body.genres) ? req.body.genres : ['драма'],
                hall: req.body.hall || 'Зал 1',
                ticketsAvailable: req.body.ticketsAvailable !== undefined ? req.body.ticketsAvailable : true,
                price: Number(req.body.price) || 300
            };
            
            const movie = db.create(newMovie);
            res.status(201).json(movie);
        } catch (err) {
            res.status(500).json({ error: 'Ошибка создания сеанса' });
        }
    },

    update: (req, res) => {
        try {
            const exists = db.findById(req.params.id);
            if (!exists) {
                return res.status(404).json({ error: 'Сеанс не найден' });
            }
            
            const movie = db.update(req.params.id, req.body);
            res.json(movie);
        } catch (err) {
            res.status(500).json({ error: 'Ошибка обновления' });
        }
    },

    patch: (req, res) => {
        try {
            const movie = db.findById(req.params.id);
            if (!movie) {
                return res.status(404).json({ error: 'Сеанс не найден' });
            }

            if (req.body.buyTicket === true) {
                if (!movie.ticketsAvailable) {
                    return res.status(400).json({ error: 'Билеты уже проданы' });
                }
                
                const updated = db.update(req.params.id, {
                    ticketsAvailable: false
                });
                
                return res.json({ 
                    message: 'Билет куплен',
                    movie: updated 
                });
            }

            const updated = db.update(req.params.id, req.body);
            res.json(updated);
            
        } catch (err) {
            res.status(500).json({ error: 'Ошибка обновления' });
        }
    },

    delete: (req, res) => {
        try {
            const deleted = db.delete(req.params.id);
            if (!deleted) {
                return res.status(404).json({ error: 'Сеанс не найден' });
            }
            res.status(204).send();
        } catch (err) {
            res.status(500).json({ error: 'Ошибка удаления' });
        }
    }
};

module.exports = movieRoutes;