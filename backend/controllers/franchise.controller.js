// MODEL
const ModelFranchises = require("../models/franchise.model");
const ENV = require("../config/env");
const ModelBelong = require("../models/belong.model");
const { default: mongoose } = require("mongoose");

// Ajout d'une franchise
const postFranchise = async (req, res) => {
  try {
    const franchise = await ModelFranchises.create(req.body);
    res.status(201).json({ message: "Franchise created !", franchise });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Recherche et affichage de toutes les franchises
const getAllFranchises = async (req, res) => {
  try {
    const franchise = await ModelFranchises.find();
    res.status(200).json(franchise);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Recherche et affichage par ID
const getFranchiseById = async (req, res) => {
  try {
    const franchise = await ModelFranchises.findById(req.params.id);
    res.status(200).json(franchise);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Rechercher tous les articles d'une franchise
const getAllArticlesByFranchise = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid franchise id" }); // Si id n'est pas conforme
    }
    const franchise = await ModelFranchises.aggregate([
      // aggregate sert à faire une jointure avec $lookup == pipeline
      {
        $match: {
          _id: new mongoose.Types.ObjectId(req.params.id), // Récupére franchise à condition que l'id soit = aux paramétres (req.params)
        },
      },
      {
        $lookup: {
          from: "articles", // Va chercher dans la collection article
          localField: "_id", // côté article on prend le champ _id
          foreignField: "franchise", // coté article on compare avec le champs fkFranchise
          as: "articles", // Ajouter tous les articles dans un tableau articles
        },
      },
      { $sort: { createdAt: -1 } }, // Trie les articles par date du plus récent au plus ancien
    ]);
    if (!franchise || franchise.length === 0) {
      return res.status(404).json({ message: "Franchise not found" }); // si je ne trouve pas la franchise
    }
    res.status(200).json(franchise);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Suppression d'une franchise
const deleteFranchise = async (req, res) => {
  try {
    const franchise = await ModelFranchises.findByIdAndDelete(req.params.id);
    if (!franchise) {
      return res.status(404).json("Franchise not found !");
    }
    res.status(200).json({ message: "Franchise deleted !" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Mise à jour d'une franchise
const updateFranchise = async (req, res) => {
  try {
    const franchise = await ModelFranchises.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: 'after' },
    );
    if (!franchise) {
      return res.status(404).json("Franchise not found !");
    }
    res.status(200).json({ message: "Franchise updated !", franchise });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

module.exports = {
  postFranchise,
  getAllFranchises,
  getFranchiseById,
  getAllArticlesByFranchise,
  deleteFranchise,
  updateFranchise,
};
