const app = require("./app");
const ENV = require("./config/env");
const connectMongoDB = require("./config/dbMongo");

const PORT = ENV.PORT || 8000;

(async () => {
  await connectMongoDB(ENV.MONGO_URI, ENV.DB_NAME);

  app.listen(PORT, () => {
    console.log(`API démarrée sur le port ${PORT}`);
  });
})();