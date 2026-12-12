const express = require('express');
const router = express.Router();
const verifyAdmin = require('../middleware/admin');

// Importation du controller
const GlossaireController = require('../controllers/glossaire.controller');
router.post('/add', verifyAdmin, GlossaireController.postGlossaire);

router.get('/all', GlossaireController.getAllGlossaires);

router.get('/:id', GlossaireController.getGlossaireById);

router.delete('/delete/:id', verifyAdmin, GlossaireController.deleteGlossaire);

router.put('/update/:id', verifyAdmin, GlossaireController.updateGlossaire);


module.exports = router;