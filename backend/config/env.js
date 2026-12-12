const dotenv = require("dotenv");

dotenv.config();

const ENV = {
  PORT: process.env.PORT || 8000,
  DB_NAME: process.env.DB_NAME,
  // En ligne : MONGO_URI (ex : MongoDB Atlas). En local : MONGO_URI_LOCAL.
  MONGO_URI: process.env.MONGO_URI || process.env.MONGO_URI_LOCAL,
  TOKEN_SIGNATURE: process.env.TOKEN_SIGNATURE,
  // URL du front (liens dans les e-mails + CORS). Plusieurs URL possibles, séparées par des virgules.
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
  DEMO_ADMIN_PASSWORD: process.env.DEMO_ADMIN_PASSWORD,
  DEMO_USER_PASSWORD: process.env.DEMO_USER_PASSWORD,
};

// Première URL de la liste : utilisée pour construire les liens des e-mails
ENV.FRONT_URL = ENV.CLIENT_URL.split(",")[0].trim();

module.exports = ENV;
