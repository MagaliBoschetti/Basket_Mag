const express = require('express');
const router = express.Router();

// Importation du controller
const ArticleController = require('../controllers/article.controller');
const verifyToken = require('../middleware/auth');
const verifyAdmin = require('../middleware/admin');


router.post('/add', verifyAdmin, ArticleController.postArticle);

router.get('/all', ArticleController.getAllArticles);

router.get('/get', ArticleController.getAllArticleSWithAllComments);

router.get('/get/:id', ArticleController.getAllCommentsByArticle);

router.delete('/delete/:id', verifyAdmin, ArticleController.deleteArticle);

router.put('/update/:id', verifyAdmin, ArticleController.updateArticle);

// route pour like
router.post('/like/:id', verifyToken, ArticleController.likeArticle);


module.exports = router;