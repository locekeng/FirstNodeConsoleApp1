const express = require('express');
const router = express.Router();
const ClasseLevel = require('../models/ClasseLevel');

// CREATE
router.post('/', async (req, res) => {
    try {
        const cl = await ClasseLevel.create(req.body);
        res.status(201).json({
            message: "Classe créée avec succès",
            data: cl
        });
    } catch (error) {
        console.error("Erreur CREATE ClasseLevel:", error);
        res.status(400).json({
            message: "Impossible de créer la classe",
            error: error.message
        });
    }
});

// READ all
router.get('/', async (req, res) => {
    try {
        const levels = await ClasseLevel.findAll();
        res.json({
            message: "Liste des classes récupérée avec succès",
            count: levels.length,
            data: levels
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des classes",
            error: error.message
        });
    }
});

// READ one
router.get('/:id', async (req, res) => {
    try {
        const cl = await ClasseLevel.findByPk(req.params.id);
        if (!cl) {
            return res.status(404).json({ message: "Classe non trouvée" });
        }
        res.json({
            message: "Classe trouvée",
            data: cl
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération de la classe",
            error: error.message
        });
    }
});

// UPDATE
router.put('/:id', async (req, res) => {
    try {
        const [updated] = await ClasseLevel.update(req.body, { where: { id: req.params.id } });
        if (!updated) {
            return res.status(404).json({ message: "Classe non trouvée pour mise à jour" });
        }
        const updatedClass = await ClasseLevel.findByPk(req.params.id);
        res.json({
            message: "Classe mise à jour avec succès",
            data: updatedClass
        });
    } catch (error) {
        res.status(400).json({
            message: "Erreur lors de la mise à jour de la classe",
            error: error.message
        });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await ClasseLevel.destroy({ where: { id: req.params.id } });
        if (!deleted) {
            return res.status(404).json({ message: "Classe non trouvée pour suppression" });
        }
        res.json({ message: "Classe supprimée avec succès" });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la suppression de la classe",
            error: error.message
        });
    }
});

module.exports = router;
