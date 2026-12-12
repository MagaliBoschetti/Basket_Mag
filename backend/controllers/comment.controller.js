// MODEL
const ModelComments = require("../models/comment.model");
const ModelArticles = require("../models/article.model")
const ENV = require("../config/env");
const { populate } = require("dotenv");

// Un commentaire ne peut être géré que par son auteur ou par un administrateur
const canManageComment = (auth, comment) =>
  auth.role === "admin" || String(comment.fkUser) === auth.id;

//Ajout d'un commentaire
const postComment = async (req, res) => {
  try {
    const comment = await ModelComments.create({
      content: req.body.content,
      fkArticle: req.body.fkArticle,
      fkUser: req.auth.id, // L'auteur vient du token, jamais du corps de la requête
    });
    res.status(201).json({ message: "Comment created !", comment });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

//Rechercher et afficher tous les commentaires
const getAllComments = async (req, res) => {
  try {
    const comment = await ModelComments.find()
      .populate("fkUser", "pseudo")
      .populate("fkArticle");
    res.status(200).json(comment);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Rechercher et afficher les commentaires par utilisateur
const getCommentsByUser = async (req, res) => {
  try {
    if (req.auth.role !== "admin" && req.auth.id !== req.params.id) {
      return res.status(403).json("Accès non autorisé !");
    }
    const comments = await ModelComments.find({ fkUser: req.params.id })
      .populate("fkUser", "pseudo")
      .populate("fkArticle");
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Rechercher et afficher les commentaires par article
const getCommentsByArticle = async (req, res) => {
  try {
    const comment = await ModelComments.findById(req.params.id).populate(
      "fkArticle",
    );
    res.status(200).json(comment);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Suppression d'un commentaire
const deleteComment = async (req, res) => {
  try {
    const comment = await ModelComments.findById(req.params.id);
    if (!comment) {
      return res.status(404).json("Comment not found !");
    }
    if (!canManageComment(req.auth, comment)) {
      return res.status(403).json("Accès non autorisé !");
    }
    await comment.deleteOne();
    res.status(200).json({ message: "Comment deleted !" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Mise à jour d'un commentaire
const updateComment = async (req, res) => {
  try {
    const comment = await ModelComments.findById(req.params.id);
    if (!comment) {
      return res.status(404).json("Comment not found !");
    }
    if (!canManageComment(req.auth, comment)) {
      return res.status(403).json("Accès non autorisé !");
    }
    // Seul le texte est modifiable
    comment.content = req.body.content;
    await comment.save();
    res.status(200).json({ message: "Comment updated !", comment }); // Optionnel : renvoyer le commentaire à jour c'est encore mieux !
  } catch (error) {
    res.status(500).json(error.message);
  }
};

module.exports = {
  postComment,
  getAllComments,
  getCommentsByUser,
  getCommentsByArticle,
  deleteComment,
  updateComment,
};
