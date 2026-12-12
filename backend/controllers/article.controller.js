//MODEL
const ModelArticles = require("../models/article.model");
const ModelBelong = require("../models/belong.model");
const ENV = require("../config/env");
const { default: mongoose } = require("mongoose");

// Ajout d'un article
const postArticle = async (req, res) => {
  try {
    // Préparation des données pour l'article
    const articleData = {
      title: req.body.title,
      resume: req.body.resume,
      picture: req.body.picture,
      content: req.body.content,
      franchise: Array.isArray(req.body.idFranchise) 
        ? req.body.idFranchise 
        : req.body.idFranchise 
          ? [req.body.idFranchise] 
          : []
    };
    // Création de l'article dans la collection Articles
    const article = await ModelArticles.create(articleData);

    // Liaison dans la table d'association ModelBelong
    if (req.body.idFranchise) {
      if (Array.isArray(req.body.idFranchise)) {
        // Si plusieurs franchises ont été sélectionnées, on crée une ligne par franchise
        const belongPromises = req.body.idFranchise.map(franchiseId => {
          return ModelBelong.create({
            fkFranchise: franchiseId,
            fkArticle: article._id,
          });
        });
        await Promise.all(belongPromises);
      } else {
        // Si une seule franchise sous forme de chaîne de caractères
        await ModelBelong.create({
          fkFranchise: req.body.idFranchise,
          fkArticle: article._id,
        });
      }
    }
    res.status(201).json({ message: "Article created !", article });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Recherche et affichage de tous les articles
const getAllArticles = async (req, res) => {
  try {
    const article = await ModelArticles.find().populate("franchise");
    return res.status(200).json(article);
  } catch (error) {
    return res.status(500).json(error.message);
  }
};

// Recherche et affichage articles et de leur commentaires
const getAllArticleSWithAllComments = async (req, res) => {
  try {
    const { default: mongoose } = require("mongoose");

    const article = await ModelArticles.aggregate([
      // FILTRE POUR RECUP ARTICLE URL
      {
        $match: { _id: new mongoose.Types.ObjectId(req.params.id) },
      },

      // RECUPERATION COMMENTAIRES
      {
        $lookup: {
          from: "comments",
          localField: "_id",
          foreignField: "fkArticle",
          as: "comments",
        },
      },

      // RECHERCHE INFO USERS DANS BDD
      {
        $lookup: {
          from: "users",
          localField: "comments.fkUser",
          foreignField: "_id",
          as: "authorsInfo",
        },
      },

      // REMPLACER ID USER PAR PSEUDO
      {
        $addFields: {
          comments: {
            $map: {
              input: "$comments",
              as: "comment",
              in: {
                $mergeObjects: [
                  "$$comment",
                  {
                    fkUser: {
                      $arrayElemAt: [
                        {
                          $filter: {
                            input: "$authorsInfo",
                            as: "author",
                            cond: {
                              $eq: ["$$author._id", "$$$comment.fkUser"],
                            },
                          },
                        },
                        0,
                      ],
                    },
                  },
                ],
              },
            },
          },
        },
      },

      // SUPPRESSION TABLEAU TEMPORAIRE JOINTURE
      {
        $project: { authorsInfo: 0 },
      },

      // TRI PAR DATE
      { $sort: { createdAt: -1 } },
    ]);

    if (!article || article.length === 0) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.status(200).json(article);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Rechercher tous les commentaires d'un article
const getAllCommentsByArticle = async (req, res) => {
  try {
    const article = await ModelArticles.aggregate([
      // 1. FILTRE POUR RECUPERER L'ARTICLE
      {
        $match: {
          _id: new mongoose.Types.ObjectId(req.params.id),
        },
      },
      // JOINTURE POUR RECUPERER LES FRANCHISES
      {
        $lookup: {
          from: "belongs",
          localField: "_id",
          foreignField: "fkArticle",
          as: "articleRelations",
        },
      },
      {
        $lookup: {
          from: "franchises",
          localField: "articleRelations.fkFranchise",
          foreignField: "_id",
          as: "franchiseDetails",
        },
      },
      // 2. JOINTURE DES COMMENTAIRES
      {
        $lookup: {
          from: "comments",
          localField: "_id",
          foreignField: "fkArticle",
          as: "comments",
        },
      },
      // 3. DEPLIAGE DU TABLEAU DE COMMENTAIRES
      {
        $unwind: {
          path: "$comments",
          preserveNullAndEmptyArrays: true,
        },
      },
      // 4. JOINTURE POUR TROUVER L'AUTEUR DU COMMENTAIRE
      {
        $lookup: {
          from: "users",
          localField: "comments.fkUser",
          foreignField: "_id",
          as: "comments.authorsInfo",
        },
      },
      // 5. DEPLIAGE DE L'INFO DE L'AUTEUR
      {
        $unwind: {
          path: "$comments.authorsInfo",
          preserveNullAndEmptyArrays: true,
        },
      },
      // 6. ADAPTATION DES CHAMPS POUR LE FRONTEND
      {
        $addFields: {
          "comments.fkUser": {
            _id: "$comments.authorsInfo._id",
            pseudo: "$comments.authorsInfo.pseudo",
          },
        },
      },
      // 7. RE-REGROUPEMENT
      {
        $group: {
          _id: "$_id",
          title: { $first: "$title" },
          resume: { $first: "$resume" },
          date: { $first: "$date" },
          picture: { $first: "$picture" },
          content: { $first: "$content" },
          franchise: { $first: "$franchiseDetails" },
          likes: { $first: "$likes" }, // On force la récupération des likes bruts du document
          comments: {
            $push: {
              $cond: {
                if: { $gt: ["$comments._id", null] },
                then: {
                  _id: "$comments._id",
                  content: "$comments.content",
                  fkUser: "$comments.fkUser",
                  createdAt: "$comments.createdAt",
                },
                else: "$$REMOVE",
              },
            },
          },
        },
      },
      // 8. NETTOYAGE ET TRI
      {
        $project: { authorsInfo: 0 },
      },
      { $sort: { "comments.createdAt": -1 } },
    ]);

    if (!article || article.length === 0) {
      return res.status(404).json({ message: "Article not found" });
    }

    // ⭐ PROTECTION JAVASCRIPT : Si "likes" est absent ou pas un tableau, on force []
    if (!article[0].likes || !Array.isArray(article[0].likes)) {
      article[0].likes = [];
    }

    return res.status(200).json(article);

  } catch (error) {
    return res.status(500).json(error.message);
  }
};

// Suppression d'un article
const deleteArticle = async (req, res) => {
  try {
    const article = await ModelArticles.findByIdAndDelete(req.params.id);
    if (!article) {
      return res.status(404).json("Article not found !");
    }
    res.status(200).json({ message: "Article deleted !" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Mise à jour d'un article
const updateArticle = async (req, res) => {
  try {
    const articleData = { ...req.body };
    if (req.body.idFranchise) {
      articleData.franchise = Array.isArray(req.body.idFranchise)
        ? req.body.idFranchise
        : [req.body.idFranchise];
    }
    const article = await ModelArticles.findByIdAndUpdate(
      req.params.id,
      articleData,
      { returnDocument: 'after' },
    );
    if (!article) {
      return res.status(404).json("Article not found !");
    }

    // Mise à jour collection Belong
    if (req.body.idFranchise) {
      await ModelBelong.deleteMany({ fkArticle: req.params.id });
      const franchiseIds = Array.isArray(req.body.idFranchise) ? req.body.idFranchise : [req.body.idFranchise];
      const belongPromises = franchiseIds.map(fId => {
        return ModelBelong.create({ fkFranchise: fId, fkArticle: req.params.id });
      });
      await Promise.all(belongPromises);
    }
    res.status(200).json({ message: "Article updated !" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Like ou dislike article
const likeArticle = async (req, res) => {
  try {
    const article = await ModelArticles.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: "Article not found !" });
    }

    const userId = (req.auth._id || req.auth.id).toString();

    // Si le tableau "likes" n'existe pas encore dans le modèle, on l'initialise
    if (!article.likes) {
      article.likes = [];
    }

    // Si user a déjà liké, on retire son Dislike. Sinon, on Like
    if (article.likes.includes(userId)) {
      article.likes = article.likes.filter((id) => id.toString() !== userId.toString());
    } else {
      article.likes.push(userId);
    }

    await article.save();
    res.status(200).json({ message: "Action enregistrée !", likes: article.likes });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

module.exports = {
  postArticle,
  getAllArticles,
  getAllArticleSWithAllComments,
  getAllCommentsByArticle,
  deleteArticle,
  updateArticle,
  likeArticle
};
