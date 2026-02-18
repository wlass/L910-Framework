const fs = require('fs');
const path = require('path');

class FileDB {
    constructor(filename) {
        this.filePath = path.join(__dirname, '../data', filename);
        this.init();
    }

    init() {
        try {
            if (!fs.existsSync(this.filePath)) {
                fs.writeFileSync(this.filePath, '[]', 'utf8');
            }
        } catch (err) {
            console.error('Ошибка создания файла:', err);
        }
    }

    read() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');
            return JSON.parse(data);
        } catch (err) {
            console.error('Ошибка чтения файла:', err);
            return [];
        }
    }

    write(data) {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf8');
            return true;
        } catch (err) {
            console.error('Ошибка записи файла:', err);
            return false;
        }
    }

    findById(id) {
        const data = this.read();
        return data.find(item => String(item.id) === String(id));
    }

    create(item) {
        const data = this.read();
        
        let newId = '1';
        if (data.length > 0) {
            const ids = data.map(m => parseInt(m.id) || 0);
            const maxId = Math.max(...ids);
            newId = String(maxId + 1);
        }
        
        const newItem = { id: newId, ...item };
        data.push(newItem);
        this.write(data);
        return newItem;
    }

    update(id, updates) {
        const data = this.read();
        const index = data.findIndex(item => String(item.id) === String(id));
        
        if (index === -1) return null;
        
        data[index] = { ...data[index], ...updates };
        this.write(data);
        return data[index];
    }

    delete(id) {
        const data = this.read();
        const filtered = data.filter(item => String(item.id) !== String(id));
        
        if (filtered.length === data.length) return false;
        
        this.write(filtered);
        return true;
    }
}

module.exports = FileDB;