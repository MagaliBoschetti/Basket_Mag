# Basket Mag

Blog full-stack consacré au basket NBA : articles, fiches des 30 franchises, glossaire, espace membre et back-office d'administration.

> **Projet de soutenance du titre professionnel Développeur Web et Web Mobile (DWWM, 2026)**, réalisé par **Magali Boschetti**.
> Cette version est une **démo publique** : les logos, maillots et photos d'origine ont été remplacés par des visuels créés pour l'occasion, et tous les textes ont été réécrits, afin de respecter les droits d'auteur.

🔗 **Démo en ligne** : [basket-mag.vercel.app](https://basket-mag.vercel.app) (le premier chargement peut prendre environ une minute, le temps que l'API gratuite se réveille)

## Aperçu

![Page d'accueil avec les derniers articles et les logos des franchises](docs/captures/accueil.png)

| Article | Franchises |
| --- | --- |
| ![Page d'un article sur le pick-and-roll](docs/captures/article.png) | ![Les 30 franchises classées par conférence](docs/captures/franchises.png) |

**Back-office administrateur** (accès privé sur la démo en ligne)

| Tableau de bord | Gestion des articles |
| --- | --- |
| ![Tableau de bord avec les statistiques du site](docs/captures/dashboard.png) | ![Liste des articles avec les boutons voir, modifier et supprimer](docs/captures/gestion-articles.png) |

![Formulaire de modification d'un article rédigé en Markdown](docs/captures/modifier-article.png)

**Version mobile**

<img src="docs/captures/mobile.png" alt="Page d'accueil sur mobile" width="300">

## Fonctionnalités

**Côté visiteur**
- Fil d'actualité avec chargement progressif des articles
- Pages des 30 franchises, classées par conférence, avec les articles associés
- Pages éditoriales (histoire de la ligue, règles du jeu) et glossaire avec index alphabétique
- Contenus rédigés en Markdown

**Côté membre**
- Inscription avec vérification de l'adresse e-mail, connexion (JWT), mot de passe oublié
- Profil : modification des informations et du mot de passe, abonnement à la newsletter
- « J'aime » et commentaires sur les articles

**Côté administrateur**
- Tableau de bord avec CRUD complet : articles, franchises, glossaire, utilisateurs
- Gestion des rôles (`user` / `admin`) et routes protégées
- Newsletter hebdomadaire envoyée automatiquement (tâche planifiée `node-cron`)

## Stack technique

| Front | Back | Outils |
| --- | --- | --- |
| React 19, Vite, React Router | Node.js, Express 5 (architecture MVC) | Git / GitHub |
| Bootstrap 5, CSS Modules | MongoDB, Mongoose | Figma (maquettes) |
| Axios, React Markdown | JWT, bcrypt, Nodemailer, node-cron | JMerise (MCD / MLD) |

## Installation en local

Prérequis : Node.js 22.12 ou plus (version 24 LTS conseillée), et MongoDB (en local ou un cluster gratuit MongoDB Atlas).

```bash
# 1. API
cd backend
cp .env.example .env      # puis remplir les valeurs
npm install
npm run seed              # remplit la base avec le contenu de démo
npm run dev               # API sur http://localhost:8000

# 2. Front (dans un autre terminal)
cd frontend
cp .env.example .env
npm install
npm run dev               # site sur http://localhost:5173
```

### Comptes de démo

Pour tester l'espace membre sur la démo en ligne, utilisez le compte lecteur. Son profil est protégé contre les modifications, et les e-mails ne sont pas envoyés dans cette version.

| Rôle | E-mail | Mot de passe |
| --- | --- | --- |
| Lecteur | `lecteur@basket-mag.demo` | `Lecteur-Demo-2026` |
| Administrateur | `admin@basket-mag.demo` | privé |

En local, `npm run seed` crée ces deux comptes avec les mots de passe définis dans le `.env` (`DEMO_ADMIN_PASSWORD`, `DEMO_USER_PASSWORD`).

## Structure du projet

```
basket-mag/
├── docs/captures/     # captures d'écran du README
├── backend/
│   ├── config/        # variables d'environnement, connexion MongoDB
│   ├── controllers/   # logique métier
│   ├── middleware/    # vérification du token JWT, gestion des erreurs
│   ├── models/        # schémas Mongoose
│   ├── router/        # routes de l'API REST
│   ├── services/      # envoi d'e-mails, newsletter planifiée
│   └── seed/          # script et données de démonstration
└── frontend/
    ├── public/assets/ # visuels (franchises, maillots, articles)
    └── src/
        ├── components/  # header, footer, navigation admin…
        ├── pages/       # pages publiques et espace membre
        ├── pagesAdmin/  # back-office
        └── utils/       # contexte d'authentification, routes protégées, URL de l'API
```

## Déploiement

- **Base de données** : MongoDB Atlas (offre gratuite)
- **API** : Render (Web Service, dossier `backend`, commande `npm start`), avec les variables du `.env.example`
- **Front** : Vercel (dossier `frontend`), avec la variable `VITE_API_URL` pointant vers l'API

## Mentions

Projet pédagogique indépendant, sans lien avec la NBA ni ses franchises. Les noms d'équipes sont cités à titre informatif. Les visuels de cette démo ont été générés spécialement pour le projet.
