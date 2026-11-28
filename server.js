const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Головна сторінка
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Перше завдання
app.get('/task1', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Друге завдання
app.get('/task2', (req, res) => {
    res.sendFile(path.join(__dirname, 'task2.html'));
});

// Підключення CSS
app.use(express.static(__dirname));

app.listen(PORT, () => {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
});