//MODEL
const ModelGlossaires = require("../models/glossaire.model");
const ENV = require("../config/env");
const { default: mongoose } = require("mongoose");

// Ajout d'une définition
const postGlossaire = async (req, res) => {
    try {
        const glossaire = await ModelGlossaires.create(req.body);
        
        res.status(201).json({message : "Definition created !", glossaire})
    } catch (error) {
        res.status(500).json(error.message)
    }
}

// Recherche et affichage de toutes les définitions
const getAllGlossaires = async (req, res) => {
    try { 
        const glossaire = await ModelGlossaires.find();

        return res.status(200).json(glossaire);
    } catch (error) {
        return res.status(500).json(error.message)
    }
}

// Récupérer une seule définition par son ID
const getGlossaireById = async (req, res) => {
    try {
        const glossaire = await ModelGlossaires.findById(req.params.id);
        if (!glossaire) {
            return res.status(404).json("Definition not found !");
        }
        return res.status(200).json(glossaire);
    } catch (error) {
        return res.status(500).json(error.message);
    }
}

// Suppression d'une définition
const deleteGlossaire = async (req, res) => {
    try {
        const glossaire = await ModelGlossaires.findByIdAndDelete(req.params.id);
        if(!glossaire){
            return res.status(404).json("Definition not found !")
        }
        res.status(200).json({message : "Definition deleted !"})
    } catch (error) {
        res.status(500).json(error.message)
    }
}

// Mise à jour d'une définition
const updateGlossaire = async (req, res) => {
    try {
        const glossaire = await ModelGlossaires.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after' },
        );
        if(!glossaire){
            return res.status(404).json("Definition not found !");
        }
        res.status(200).json({message : "Definition updated !"})
    } catch (error) {
        res.status(500).json(error.message)
    }
}

module.exports = {
    postGlossaire,
    getAllGlossaires,
    getGlossaireById,
    deleteGlossaire,
    updateGlossaire
}