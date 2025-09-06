const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const ClasseLevel = require('./ClasseLevel');

const Student = sequelize.define('Student', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    firstName: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
            notEmpty: { msg: "Le prénom ne peut pas être vide" },
            len: { args: [2, 50], msg: "Le prénom doit contenir entre 2 et 50 caractères" }
        }
    },
    lastName: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
            notEmpty: { msg: "Le nom de famille ne peut pas être vide" },
            len: { args: [2, 50], msg: "Le nom doit contenir entre 2 et 50 caractères" }
        }
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: { msg: "L'email doit être valide" },
            notEmpty: { msg: "L'email ne peut pas être vide" }
        }
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: { args: 3, msg: "L'âge minimum est 3 ans" },
            max: { args: 120, msg: "L'âge maximum est 120 ans" },
            isInt: { msg: "L'âge doit être un nombre entier" }
        }
    },
    ClasseLevelId: {          
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: ClasseLevel,
            key: 'id'
        },
        onDelete: 'CASCADE',  
        onUpdate: 'CASCADE'
    }
}, {
    tableName: 'students',
    timestamps: true,
    paranoid: true
});

// Relations
Student.belongsTo(ClasseLevel);
ClasseLevel.hasMany(Student);

module.exports = Student;
