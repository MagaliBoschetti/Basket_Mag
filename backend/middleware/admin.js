const verifyToken = require("./auth");
const createError = require("./error");

// Refuse l'accès si l'utilisateur connecté n'est pas administrateur
const checkAdmin = (req, res, next) => {
  if (req.auth?.role !== "admin") {
    return next(createError(403, "Accès réservé aux administrateurs"));
  }
  next();
};

// Vérifie d'abord le token, puis le rôle
module.exports = [verifyToken, checkAdmin];
