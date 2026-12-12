const express = require("express");
const router = express.Router();

// Importation du controller
const CommentController = require("../controllers/comment.controller");
const verifyToken = require("../middleware/auth.js");
const verifyAdmin = require("../middleware/admin");

router.post("/add", verifyToken, CommentController.postComment);

router.get("/all", verifyAdmin, CommentController.getAllComments);

router.get("/get/:id", CommentController.getCommentsByArticle);

router.get("/:id", verifyToken, CommentController.getCommentsByUser);

router.delete("/delete/:id", verifyToken, CommentController.deleteComment);

router.put("/update/:id", verifyToken, CommentController.updateComment);

module.exports = router;
