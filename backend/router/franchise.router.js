const express = require("express");
const router = express.Router();
const verifyAdmin = require('../middleware/admin');

// Importation du controller
const FranchiseController = require("../controllers/franchise.controller");

router.post("/add", verifyAdmin, FranchiseController.postFranchise);

router.get("/all", FranchiseController.getAllFranchises);

router.get("/:id", FranchiseController.getFranchiseById);

router.get("/get/:id", FranchiseController.getAllArticlesByFranchise);

router.delete("/delete/:id", verifyAdmin, FranchiseController.deleteFranchise);

router.put("/update/:id", verifyAdmin, FranchiseController.updateFranchise);

module.exports = router;
