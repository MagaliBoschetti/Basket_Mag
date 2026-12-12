// Importation du module express
const express = require("express");
// Création d'un router express
const router = express.Router();
// Importation du model users
const UserController = require("../controllers/user.controller.js");
const verifyToken = require("../middleware/auth.js");
const verifyAdmin = require("../middleware/admin");


router.post("/register", UserController.register);

router.post("/add", verifyAdmin, UserController.register);

router.get("/all", verifyAdmin, UserController.getAllUsers);

// Route VerifyEmail
router.get('/verify', UserController.verifyEmail)

router.get("/get/:id", verifyToken, UserController.getUserById);

router.delete("/delete/:id", verifyAdmin, UserController.deleteUser);

router.put("/update/:id", verifyToken, UserController.updateUser);

router.post("/sign", UserController.sign);

// Route mot de passe oublié et réinitialisation mot de passe
router.post('/forgotPassword', UserController.forgotPassword)
router.post('/updatepassword', verifyToken, UserController.updatePasswordFromProfil)
router.post('/resetpassword', UserController.resetPassword)


module.exports = router;
