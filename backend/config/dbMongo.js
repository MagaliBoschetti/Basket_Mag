const mongoose = require("mongoose");

const connectMongoDB = async (mongoURI, dbName) => {
  try {
    if (!mongoURI) {
      throw new Error("MONGO_URI manquante");
    }
    if (!dbName) {
      throw new Error("DB_NAME manquant");
    }

    await mongoose.connect(mongoURI, { dbName });
    console.log(`✅ MongoDB connecté à ${dbName}`);
  } catch (error) {
    // pour empêcher l'app de tourner sans DB :
    console.error("❌ Erreur de connexion MongoDB:", error.message);
    process.exit(1);
  }
};

module.exports = connectMongoDB;
