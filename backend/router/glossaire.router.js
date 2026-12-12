const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth.js');

// Importation du controller
const GlossaireController = require('../controllers/glossaire.controller');
router.post('/add', verifyToken, GlossaireController.postGlossaire);

router.get('/all', GlossaireController.getAllGlossaires);

router.get('/:id', GlossaireController.getGlossaireById);

router.delete('/delete/:id', verifyToken, GlossaireController.deleteGlossaire);

router.put('/update/:id', verifyToken, GlossaireController.updateGlossaire);


module.exports = router;