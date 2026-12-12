// MODEL
const ModelUsers = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const ENV = require("../config/env");
const { DEMO_USER_EMAIL } = require("../config/demo");
const { default: mongoose } = require("mongoose");
const { sendMail } = require("../services/mailer");
const { log } = require("console");

// Champs qu'un membre peut remplir lui-même
const USER_FIELDS = ["name", "firstName", "pseudo", "email", "isSubscribe"];
// Champs réservés à l'administrateur
const ADMIN_FIELDS = [...USER_FIELDS, "role", "isVerified", "isActive"];

// Ne garde que les champs autorisés (empêche par exemple de s'attribuer le rôle admin)
const pickFields = (body, fields) =>
  Object.fromEntries(
    fields.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]),
  );

// Refuse les objets à la place du texte attendu (injection d'opérateurs MongoDB comme $ne)
const isText = (value) => typeof value === "string" && value !== "";

// Compte lecteur partagé de la démo : seul l'admin peut le modifier
const isLockedDemoUser = (user, auth) =>
  user.email === DEMO_USER_EMAIL && auth.role !== "admin";
const DEMO_LOCKED_MESSAGE =
  "Ce compte de démonstration est partagé : son profil ne peut pas être modifié. 🔒";

// Cette fonction est une fonction asynchrone nommée 'register'
const register = async (req, res, next) => {
  //Génération d'un token unique pour la vérification d'email
  const verificationToken = crypto.randomBytes(32).toString("hex");
  // URL avec token tout juste créé
  const verificationUrl = `${ENV.FRONT_URL}/verify?token=${verificationToken}`;
  // Début du bloc try pour la gestion des erreurs
  try {
    const { email, pseudo, password } = req.body;

    // SÉCURISATION, NETTOYAGE ET VALIDATION DE L'EMAIL
    if (!isText(email)) {
      return res.status(400).json("L'adresse e-mail est obligatoire. ❌");
    }
    const cleanedEmail = email
      // Nettoyage anti-injection XSS / Code frauduleux rudimentaire et suppression des espaces inutiles au début et à la fin
      .trim()
      // Neutralisation caractères de balises HTML (<, >, /, &) pour empêcher l'exécution de scripts injectés
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;");

    // Regex pour valider la conformité du format (caractères valides, un @, un nom de domaine et extension de 2 caractères minimum)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(cleanedEmail)) {
      return res
        .status(400)
        .json(
          "L'adresse e-mail n'est pas conforme ou contient des caractères interdits. ❌",
        );
    }

    if (!isText(pseudo)) {
      return res.status(400).json("Le pseudo est obligatoire. ❌");
    }

    // VÉRIFICATION SÉCURITÉ DU MOT DE PASSE
    // Regex cherche s'il y a au moins UN caractère qui n'est ni une lettre ni un chiffre
    const specialCharRegex = /[^a-zA-Z0-9]/;

    if (!isText(password) || password.length < 12 || !specialCharRegex.test(password)) {
      return res
        .status(400)
        .json(
          "Le mot de passe doit contenir au moins 12 caractères et au moins 1 caractère spécial. ❌",
        );
    }

    // Vérification email et pseudo déjà existant
    const existingEmail = await ModelUsers.findOne({ email });
    const existingPseudo = await ModelUsers.findOne({ pseudo });

    if (existingEmail && existingPseudo) {
      return res
        .status(400)
        .json(
          "Cet e-mail est déjà enregistré et ce pseudo est déjà utilisé. ❌",
        );
    }
    if (existingEmail) {
      return res
        .status(400)
        .json("Cette adresse e-mail est déjà enregistrée. ❌");
    }
    if (existingPseudo) {
      return res
        .status(400)
        .json("Ce pseudo est déjà pris, veuillez en choisir un autre. ❌");
    }
    /* Hashage du mot de passe avec bcrypt, "10" est le nombre de tours de salage */
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    /* Création d'un nouvel utlisateur dans la base de données avec les informations reçues et le mot de passe hashé */
    await ModelUsers.create({
      // Sur la route publique /register, req.auth n'existe pas : seuls les champs d'un membre sont acceptés.
      // Sur /add (réservée à l'admin), le rôle et les statuts sont aussi pris en compte.
      ...pickFields(req.body, req.auth?.role === "admin" ? ADMIN_FIELDS : USER_FIELDS),
      password: hashedPassword,
      verificationToken: verificationToken,
    });

    // Envoi email de vérification avec le modèle HTML HTML
    await sendMail(
      req.body.email,
      "Vérifier votre email",
      `
      <div style="font-family: sans-serif; text-align: center; padding: 20px;">
        <h1>Bienvenue sur Basket Mag ! 🏀</h1>
        <p>Merci pour votre inscription. Activez votre compte en cliquant sur le bouton ci-dessous :</p>
        <a href="${verificationUrl}" style="background-color: purple; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 15px;">
          Activer mon compte
        </a>
      </div>
      `,
    );

    /* Envoi d'une réponse avec le  status 201 (créé) et un message de confirmation*/
    return res.status(201).json("User created !");
  } catch (error) {
    /* Si une erreur se produit lors de la création de l'utilisateur, nous l'affichons dans la console */
    res.status(500).json(error.message);
  }
};

const verifyEmail = async (req, res) => {
  try {
    // Récupérer le token envoyé
    const { token } = req.query;
    // Chercher user qui possède ce token en BDD
    const user = await ModelUsers.findOne({ verificationToken: token });
    if (!user) {
      return res.status(400).json("Token invalide !");
    }
    user.isVerified = true;
    // user.isActive = true;
    user.verificationToken = undefined; // Suppression token pour qu'il ne soit plus réutilisable
    await user.save();
    res.status(200).json("Email vérifié !");
  } catch (error) {
    console.log(error);
    res.status(500).json(error.message);
  }
};

//Fonction pour se connecter
const sign = async (req, res, next) => {
  try {
    if (!isText(req.body.email) || !isText(req.body.password)) {
      return res.status(400).json("Wrong Credential !");
    }
    //Recherche de l'utilisateur dans la base de données par son mail
    const user = await ModelUsers.findOne({ email: req.body.email });
    // Si l'utilisateur n'est pas trouvé, renvoi une erreur 404
    if (!user) return res.status(404).json("User not found !");

    // Blocage connexion si email non verifié
    if (!user.isVerified) {
      return res.status(403).json("Veuillez vérifier votre email !");
    }

    // Compare le mot de passe fourni dans la requête avec le mot de passe de l'utilisateur (qui est dans la BDD)
    const comparePassword = await bcrypt.compare(
      req.body.password,
      user.password,
    );

    // Si le mot de passe est incorrect, renvoie une erreur 400
    if (!comparePassword) return res.status(400).json("Wrong Credential !");

    // Crée un jeton JWT pour l'utilisateur avec son ID, expire après 24h
    const token = jwt.sign(
      // 1er argument = charge utile du token. Ici nous incluons l'ID de l'utilisateur
      { id: user._id, role: user.role },

      // 2éme argument = clé secréte, utilisée pour signer le token. Nous la récupérons à partir des variables d'environnement
      ENV.TOKEN_SIGNATURE,

      // 3 éme argument = objet contenant les options du token. Ici nous définissons une durée d'expiration de 24h pour le token
      { expiresIn: "24h" },
    );

    /* toJSON() retire le mot de passe et les tokens internes (voir user.model.js) */
    return res.status(200).json({ ...user.toJSON(), token });
  } catch (error) {
    return res.status(500).json(error.message);
  }
};

const forgotPassword = async (req, res) => {
  try {
    if (!isText(req.body.email)) {
      return res.status(400).json("L'adresse e-mail est obligatoire. ❌");
    }
    const user = await ModelUsers.findOne({ email: req.body.email });
    if (!user) return res.status(404).json("User not found !");
    // Génération du token
    const resetToken = crypto.randomBytes(32).toString("hex");
    // Stockage du token + expiration = 1h
    user.resetToken = resetToken;
    user.resetTokenExpire = Date.now() + 3600000;
    await user.save();
    // Lien du reset envoyé au front
    const resetUrl = `${ENV.FRONT_URL}/reset-password/${resetToken}`;
    // Envoi email
    await sendMail(
      user.email,
      "Réinitialisation de votre mot de passe - Basket Mag",
      `
  <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
    <h2 style="color: purple; text-align: center;">Demande de réinitialisation 🏀</h2>
    <p>Bonjour,</p>
    <p>Vous avez demandé la réinitialisation de votre mot de passe pour votre compte Basket Mag.</p>
    <p>Ce lien est précieux et reste <strong>valide pendant 1 heure</strong>. Cliquez sur le bouton ci-dessous pour choisir un nouveau mot de passe :</p>
    
    <div style="text-align: center; margin: 30px 0;">
      <a href="${resetUrl}" style="background-color: purple; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
        Réinitialiser mon mot de passe
      </a>
    </div>
    
    <p style="font-size: 0.85rem; color: gray;">Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet e-mail en toute sécurité.</p>
  </div>
  `,
    );
    res.status(200).json("Email sent !");
  } catch (error) {
    console.log(error);
    res.status(500).json(error.message);
  }
};

const updatePasswordFromProfil = async (req, res) => {
  try {
    const { newPassword } = req.body;
    // Un membre ne peut changer que son propre mot de passe ; l'admin peut en cibler un autre
    const userId =
      req.auth.role === "admin" && isText(req.body.userId)
        ? req.body.userId
        : req.auth.id;

    if (!isText(newPassword) || newPassword.length < 12) {
      return res
        .status(400)
        .json("Le mot de passe doit contenir au moins 12 caractères.");
    }

    const user = await ModelUsers.findById(userId);
    if (!user) return res.status(404).json("User not found !");
    if (isLockedDemoUser(user, req.auth)) {
      return res.status(403).json(DEMO_LOCKED_MESSAGE);
    }

    // On hash le nouveau mot de passe
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // On met à jour l'utilisateur en BDD
    await ModelUsers.findByIdAndUpdate(userId, {
      password: hashedPassword,
    });

    res.status(200).json("Mot de passe mis à jour avec succès ! 🎉");
  } catch (error) {
    return res.status(500).json(error.message);
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    if (!isText(token)) {
      return res
        .status(400)
        .json("Le lien de réinitialisation est invalide ou a expiré. ❌");
    }

    // Validation de la longueur
    if (!isText(password) || password.length < 12) {
      return res
        .status(400)
        .json("Le mot de passe doit contenir au moins 12 caractères.");
    }

    // Recherche de l'utilisateur qui possède CE token ET dont le token n'a pas expiré (envoyé par mail)
    const user = await ModelUsers.findOne({
      resetToken: token,
      resetTokenExpire: { $gt: Date.now() }, // $gt signifie "Greater Than" (plus grand que maintenant)
    });

    if (!user) {
      return res
        .status(400)
        .json("Le lien de réinitialisation est invalide ou a expiré. ❌");
    }

    // On hash le nouveau mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Application nouveau mot de passe et nettoyage champs de reset
    user.password = hashedPassword;
    user.resetToken = undefined;
    user.resetTokenExpire = undefined;
    await user.save();

    return res.status(200).json("Mot de passe mis à jour avec succès ! 🎉");
  } catch (error) {
    return res.status(500).json(error.message);
  }
};

// Fonction pour récupérer tous les user
const getAllUsers = async (req, res) => {
  try {
    // Vérifier le rôle
    if (req.auth.role !== "admin")
      return res.status(403).json("Accès non autorisé !");
    //Récupérer tous les users depuis la base de données
    // La fonction find() permet de récupérer tous les users
    const users = await ModelUsers.find({});
    // Envoyer une réponse avec les users récupérés
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Cette fonction est une fonction asynchrone nommée 'GetUserById'
const getUserById = async (req, res) => {
  try {
    // Un membre ne peut consulter que son propre profil
    if (req.auth.role !== "admin" && req.auth.id !== req.params.id) {
      return res.status(403).json("Accès non autorisé !");
    }

    /* Nous essayons de récupérer un utilisateur de notre base de données
    'Model.findById(req.params.id)' cherche un utilisateur avec l'ID fourni dans les paramètres de la requête */
    const user = await ModelUsers.findById(req.params.id);

    /* Si aucun utilisateur n'est trouvé avec cet ID, nous renvoyons un status 404 (non trouvé) avec un message d'erreur*/
    if (!user) return res.status(404).json("User not found !");

    /* Si l'utilisateur est trouvé, nous renvoyons un status 200 (ok) avec les données de l'utilisateur */
    return res.status(200).json(user);
  } catch (error) {
    /* Si une erreur se produit lors de la récupération de l'utilisateur, nous l'affichons dans la console */
    return res.status(500).json(error.message);
  }
};

// Rechercher tous les commentaires d'un user
const getAllCommentsByUser = async (req, res) => {
  try {
    // Vérifier le rôle
    if (req.auth.role !== "admin")
      return res.status(403).json("Accès non autorisé !");
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid user id" }); // Si id n'est pas conforme
    }
    const user = await ModelUsers.aggregate([
      // aggregate sert à faire une jointure avec $lookup == pipeline
      {
        $match: {
          _id: new mongoose.Types.ObjectId(req.params.id), // Récupére user à condition que l'id soit = aux paramétres (req.params)
        },
      },
      {
        $lookup: {
          from: "comments", // Va chercher dans la collection comment
          localField: "_id", // côté user on prend le champ _id
          foreignField: "fkUser", // coté comment on compare avec le champs fkArticle
          as: "comments", // Ajouter tous les commentaires dans un tableau comments
        },
      },
      { $sort: { createdAt: -1 } }, // Trie les commentaires par date du plus récent au plus ancien
    ]);

    if (!user || user.length === 0) {
      return res.status(404).json({ message: "User not found" }); // si je ne trouve pas de user
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Fonction pour supprimer un user
const deleteUser = async (req, res, next) => {
  try {
    // Rechercher l'utilisateur par son ID dans la base de données
    //Supprimer l'utilisateur de la base de données
    const user = await ModelUsers.findByIdAndDelete(req.params.id);

    // Vérifier si l'utilisateur existe
    if (!user) return res.status(404).json("User not found !");

    /* Envoyer une réponse avec un message indiquant que l'utilisateur a été mis à jour avec les données mises à jour de l'utilisateur */
    return res
      .status(200)
      .json(`The User with the ID ${req.params.id} deleted !`);
  } catch (error) {
    /* Si une erreur se produit lors de la récupération de l'utilisateur, nous l'affichons dans la console */
    return res.status(500).json(error.message);
  }
};

// Fonction pour mettre à jour un utilisateur
const updateUser = async (req, res, next) => {
  try {
    //Recherche l'utilsateur par son ID dans la base de données
    const user = await ModelUsers.findById(req.params.id);
    //Vérifier si l'utilisateur existe
    if (!user) return res.status(404).json("User not found !");

    // Blocage pour être sur que le user modifie bien son prore profil
    if (req.auth.role !== "admin" && req.auth.id !== req.params.id) {
      return res.status(403).json("Accès non autorisé !");
    }

    if (isLockedDemoUser(user, req.auth)) {
      return res.status(403).json(DEMO_LOCKED_MESSAGE);
    }

    // Le rôle et les statuts ne sont modifiables que par l'admin.
    // Le mot de passe se change uniquement via /updatepassword.
    const dataToUpdate = pickFields(
      req.body,
      req.auth.role === "admin" ? ADMIN_FIELDS : USER_FIELDS,
    );

    /* Mettre à jour l'utilisateur avec les données fournies dans le corps de la requête */
    const userUpdated = await ModelUsers.findByIdAndUpdate(
      req.params.id,
      { $set: dataToUpdate },
      { returnDocument: 'after' },
      /*{ $set: dataToUpdate } est l'objet qui contient les nouvelles valeurs pour les champs que vous voulez mettre à jour.
        dataToUpdate contient les champs autorisés parmi ceux envoyés par le client.
        $set est un opérateur de mise à jour MongoDB qui remplace la valeur d'un champ par la nouvelle valeur spécifiée.
      { new: true } est une option qui, lorsqu'elle est définie sur true, renvoie le document modifié plutôt que le document original.*/
    ); /* Envoyer une réponse avec un message indiquant que l'utilisateur a été mis à jour avec les données mises à jour de l'utilisateur */
    res.status(200).json({
      message: "User updated !",
      userUpdated,
    });
  } catch (error) {
    /* Si une erreur se produit lors de la récupération de l'utilisateur, nous l'affichons dans la console */
    return res.status(500).json(error.message);
  }
};




// Exporter dans le module exports

module.exports = {
  register,
  sign,
  getAllUsers,
  getUserById,
  getAllCommentsByUser,
  deleteUser,
  updateUser,
  verifyEmail,
  forgotPassword,
  updatePasswordFromProfil,
  resetPassword,
};
