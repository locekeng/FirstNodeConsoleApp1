process.stdout.write("\uFEFF"); // forcer l'UTF-8

const express = require('express');
const cors = require('cors');
const sequelize = require('./db');
const ClasseLevel = require('./models/ClasseLevel');
const Student = require('./models/Student');

const classeLevelRoutes = require('./routes/classeLevelRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Bienvenue sur l'API School 🚀. Utilise /api/students ou /api/classelevels");
});
app.use('/api/classelevels', classeLevelRoutes);
app.use('/api/students', studentRoutes);

app.use((req, res, next) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    next();
});
// Synchroniser la BD et démarrer le serveur
sequelize.sync({ alter: true }).then(() => {
    app.listen(3000, () => console.log('Server running on http://localhost:3000'));
});


