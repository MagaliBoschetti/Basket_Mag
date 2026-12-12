/**
 * Script de seed : remplit la base avec le contenu de démonstration.
 * Lancement : npm run seed (depuis le dossier backend)
 *
 * ATTENTION : vide les collections franchises, articles, glossaire,
 * commentaires, liaisons article-franchise et utilisateurs avant d'insérer les données.
 */
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const ENV = require("../config/env");
const { DEMO_USER_EMAIL } = require("../config/demo");

const Franchise = require("../models/franchise.model");
const Article = require("../models/article.model");
const Glossaire = require("../models/glossaire.model");
const Comment = require("../models/comment.model");
const User = require("../models/user.model");
const Belong = require("../models/belong.model");

const teams = require("./data/teams.json");
const franchiseContent = require("./data/franchises");
const articles = require("./data/articles");
const glossaire = require("./data/glossaire");

const DAY = 24 * 60 * 60 * 1000;

const letterOf = (term) => {
  const first = term.trim().charAt(0).toUpperCase();
  return /[0-9]/.test(first) ? "1.2.3" : first;
};

const run = async () => {
  const uri = ENV.MONGO_URI;
  if (!uri || !ENV.DB_NAME) {
    throw new Error("MONGO_URI (ou MONGO_URI_LOCAL) et DB_NAME doivent être définis dans le .env");
  }
  if (!ENV.DEMO_ADMIN_PASSWORD || !ENV.DEMO_USER_PASSWORD) {
    throw new Error("DEMO_ADMIN_PASSWORD et DEMO_USER_PASSWORD doivent être définis dans le .env (12 caractères minimum)");
  }

  await mongoose.connect(uri, { dbName: ENV.DB_NAME });
  console.log(`✅ Connecté à ${ENV.DB_NAME}`);

  await Promise.all([
    Franchise.deleteMany({}),
    Article.deleteMany({}),
    Glossaire.deleteMany({}),
    Comment.deleteMany({}),
    User.deleteMany({}),
    Belong.deleteMany({}),
  ]);

  // FRANCHISES
  const franchiseDocs = await Franchise.insertMany(
    teams.map((t) => {
      const abbr = t.abbr.toLowerCase();
      const data = franchiseContent[t.abbr];
      return {
        franchiseName: t.name,
        conference: t.conference,
        prize: data.prize,
        logo: `${abbr}.svg`,
        jersey1: `${abbr}-1.svg`,
        jersey2: `${abbr}-2.svg`,
        franchiseContent: data.content,
      };
    }),
  );
  const idByAbbr = Object.fromEntries(teams.map((t, i) => [t.abbr, franchiseDocs[i]._id]));
  console.log(`🏀 ${franchiseDocs.length} franchises`);

  // UTILISATEURS DE DÉMO
  const [admin, user] = await User.insertMany([
    {
      name: "Admin",
      firstName: "Demo",
      pseudo: "admin_demo",
      email: "admin@basket-mag.demo",
      role: "admin",
      isVerified: true,
      password: await bcrypt.hash(ENV.DEMO_ADMIN_PASSWORD, 10),
    },
    {
      name: "Lecteur",
      firstName: "Demo",
      pseudo: "fan_de_basket",
      email: DEMO_USER_EMAIL,
      role: "user",
      isVerified: true,
      password: await bcrypt.hash(ENV.DEMO_USER_PASSWORD, 10),
    },
  ]);
  console.log("👤 2 comptes de démo (admin + lecteur)");

  // ARTICLES
  const now = Date.now();
  const articleDocs = [];
  for (const a of articles) {
    const date = new Date(now - a.daysAgo * DAY);
    const doc = await Article.create({
      title: a.title,
      resume: a.resume,
      picture: a.picture,
      content: a.content,
      date,
      franchise: a.teams.map((abbr) => idByAbbr[abbr]),
      likes: a.daysAgo < 10 ? [String(user._id)] : [],
    });
    // createdAt est géré par Mongoose : on le date pour avoir un fil d'actu réaliste
    await Article.collection.updateOne({ _id: doc._id }, { $set: { createdAt: date } });
    // Table d'association utilisée par la page détail d'un article
    if (doc.franchise.length > 0) {
      await Belong.insertMany(doc.franchise.map((fkFranchise) => ({ fkFranchise, fkArticle: doc._id })));
    }
    articleDocs.push(doc);
  }
  console.log(`📰 ${articleDocs.length} articles`);

  // COMMENTAIRES
  await Comment.insertMany([
    { content: "Super clair, je comprends enfin ce que les commentateurs veulent dire !", fkUser: user._id, fkArticle: articleDocs[0]._id },
    { content: "Merci pour le tableau, très pratique pour suivre la saison.", fkUser: user._id, fkArticle: articleDocs[7]._id },
    { content: "Bienvenue sur Basket Mag ! N'hésitez pas à laisser vos questions en commentaire.", fkUser: admin._id, fkArticle: articleDocs[0]._id },
  ]);
  console.log("💬 3 commentaires");

  // GLOSSAIRE
  await Glossaire.insertMany(glossaire.map((g) => ({ ...g, letter: letterOf(g.term) })));
  console.log(`📖 ${glossaire.length} termes de glossaire`);

  await mongoose.disconnect();
  console.log("✅ Seed terminé");
};

run().catch(async (err) => {
  console.error("❌ Erreur pendant le seed :", err.message);
  await mongoose.disconnect();
  process.exit(1);
});
