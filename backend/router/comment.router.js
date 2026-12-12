const express = require("express");
const router = express.Router();

// Importation du controller
const CommentController = require("../controllers/comment.controller");
const verifyToken = require("../middleware/auth.js");

router.post("/add", CommentController.postComment);

router.get("/all", CommentController.getAllComments);

router.get("/get/:id", CommentController.getCommentsByArticle);

router.get("/:id", verifyToken, CommentController.getCommentsByUser);

router.delete("/delete/:id", CommentController.deleteComment);

router.put("/update/:id", CommentController.updateComment);

module.exports = router;
