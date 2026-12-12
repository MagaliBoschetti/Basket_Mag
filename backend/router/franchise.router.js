const express = require("express");
const router = express.Router();
const verifyToken = require ('../middleware/auth.js')

// Importation du controller
const FranchiseController = require("../controllers/franchise.controller");

router.post("/add", verifyToken, FranchiseController.postFranchise);

router.get("/all", FranchiseController.getAllFranchises);

router.get("/:id", FranchiseController.getFranchiseById);

router.get("/get/:id", FranchiseController.getAllArticlesByFranchise);

router.delete("/delete/:id", FranchiseController.deleteFranchise);

router.put("/update/:id", FranchiseController.updateFranchise);

module.exports = router;
