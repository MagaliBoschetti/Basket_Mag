const express = require("express");
const ENV = require("./config/env");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");

// IMPORT ROUTES
const UserRouter = require("./router/user.router");
const FranchiseRouter = require("./router/franchise.router");
const ArticleRouter = require("./router/article.router");
const GlossaireRouter = require("./router/glossaire.router");
const CommentRouter = require("./router/comment.router");


// INITIALISATION DU CRON NEWSLETTER (Tâche de fond hebdomadaire)
require("./services/cron-newsletter");

// MIDDLEWARES
app.use(express.json());
app.use(
  cors({
    origin: ENV.CLIENT_URL.split(",").map((url) => url.trim()),
    credentials: true,
  }),
);
app.use(cookieParser());

// URLS API PREFIX
app.use("/api/users", UserRouter);
app.use("/api/franchises", FranchiseRouter);
app.use("/api/articles", ArticleRouter);
app.use("/api/glossaire", GlossaireRouter);
app.use("/api/comments", CommentRouter);

//MIDDLEWARE DE GESTION D'ERREURS
app.use((error, req, res, next) => {
  const status = error.status || 500;
  const message = error.message || "Une erreur est survenue";
  const details = error.details || null;

  res.status(status).json({
    error: {
      status,
      message,
      details,
    },
  });
});

module.exports = app;
