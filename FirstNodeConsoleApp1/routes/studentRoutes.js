const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const ClasseLevel = require('../models/ClasseLevel');

// CREATE
router.post('/', async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json({
            message: "Étudiant créé avec succès",
            data: student
        });
    } catch (error) {
        console.error("Erreur CREATE Student:", error);
        res.status(400).json({
            message: "Impossible de créer l'étudiant",
            error: error.message
        });
    }
});

// READ all
router.get('/', async (req, res) => {
    try {
        const students = await Student.findAll({ include: ClasseLevel });
        res.json({
            message: "Liste des étudiants récupérée avec succès",
            count: students.length,
            data: students
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des étudiants",
            error: error.message
        });
    }
});

// READ one
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id, { include: ClasseLevel });
        if (!student) {
            return res.status(404).json({ message: "Étudiant non trouvé" });
        }
        res.json({
            message: "Étudiant trouvé",
            data: student
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération de l'étudiant",
            error: error.message
        });
    }
});

// UPDATE
router.put('/:id', async (req, res) => {
    try {
        const [updated] = await Student.update(req.body, { where: { id: req.params.id } });
        if (!updated) {
            return res.status(404).json({ message: "Étudiant non trouvé pour la mise à jour" });
        }
        const updatedStudent = await Student.findByPk(req.params.id, { include: ClasseLevel });
        res.json({
            message: "Étudiant mis à jour avec succès",
            data: updatedStudent
        });
    } catch (error) {
        res.status(400).json({
            message: "Erreur lors de la mise à jour de l'étudiant",
            error: error.message
        });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Student.destroy({ where: { id: req.params.id } });
        if (!deleted) {
            return res.status(404).json({ message: "Étudiant non trouvé pour suppression" });
        }
        res.json({ message: "Étudiant supprimé avec succès" });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la suppression de l'étudiant",
            error: error.message
        });
    }
});

module.exports = router;
