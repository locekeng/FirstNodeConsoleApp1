const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const ClasseLevel = sequelize.define('ClasseLevel', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: { msg: "Le nom de la classe ne peut pas être vide" },
            len: { args: [2, 100], msg: "Le nom doit contenir entre 2 et 100 caractères" }
        }
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'classe_levels',
    timestamps: true,          
    paranoid: true             
});

module.exports = ClasseLevel;
