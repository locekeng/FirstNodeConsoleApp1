const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('nodeschoolapi', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

sequelize.authenticate()
    .then(() => console.log('Connexion à MySQL réussie'))
    .catch(err => console.error('Erreur de connexion:', err));

module.exports = sequelize;
