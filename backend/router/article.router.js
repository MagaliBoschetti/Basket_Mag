const express = require('express');
const router = express.Router();

// Importation du controller
const ArticleController = require('../controllers/article.controller');
const verifyToken = require('../middleware/auth');


router.post('/add', ArticleController.postArticle);

router.get('/all', ArticleController.getAllArticles);

router.get('/get', ArticleController.getAllArticleSWithAllComments);

router.get('/get/:id', ArticleController.getAllCommentsByArticle);

router.delete('/delete/:id', ArticleController.deleteArticle);

router.put('/update/:id', ArticleController.updateArticle);

// route pour like
router.post('/like/:id', verifyToken, ArticleController.likeArticle);


module.exports = router;