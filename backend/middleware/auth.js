const jwt = require("jsonwebtoken");
const ENV = require("../config/env");
const createError = require("./error");

const verifyToken = (req, res, next) => {
  //Récupére le token à partir du headers
  const token = req.headers.authorization?.split(" ")[1];

  // Si le jeton (token) n'est pas présent, renvoie une erreur 401 (accès refusé)
  if (!token) {
    return next(createError(401, "Token manquant"));
  }

  // Vérifier la validité du token en utilisant jwt.verify
  try {
    const user = jwt.verify(token, ENV.TOKEN_SIGNATURE);
    // Si la vérification réussit, ajoute les informations de l'utilisateur dans req.auth
    req.auth = user;
    next();
  } catch (err) {
    // Token invalide ou expiré
    return next(createError(403, "Token non valide ou expiré"));
  }
};

module.exports = verifyToken;
