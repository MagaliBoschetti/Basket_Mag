const cron = require("node-cron");
const nodemailer = require("nodemailer");
const ENV = require("../config/env");

// Importation des modèles Mongoose
const ModelUsers = require("../models/user.model");
const ModelNewsletter = require("../models/newsletter.model");
const ModelReceived = require("../models/received.model");
const ModelArticles = require("../models/article.model");

// Configuration du transporteur de mail (Nodemailer) aligné sur fichier .env
const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || "sandbox.smtp.mailtrap.io",
  port: parseInt(process.env.MAIL_PORT) || 2525,
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

//   Planification CRON de test : S'exécute toutes les minutes ('*/1 * * * *')
//   POUR LA PRODUCTION (Tous les lundis à 9h00), remplacez par : '0 9 * * 1'

cron.schedule("0 9 * * 1", async () => {
  console.log("⏰ [CRON] Début du traitement de la newsletter hebdomadaire...");

  try {
    // Récupération des utilisateurs actifs et abonnés
    const subscribers = await ModelUsers.find({
      isSubscribe: true,
      isActive: true,
    });
    if (subscribers.length === 0) {
      console.log("ℹ️ Aucun abonné actif trouvé en base de données.");
      return;
    }

    // Récupération des articles publiés ces 7 derniers jours
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const recentArticles = await ModelArticles.find({
      createdAt: { $gte: oneWeekAgo },
    }).sort({ createdAt: -1 });

    if (recentArticles.length === 0) {
      console.log(
        "ℹ️ Aucun nouvel article publié cette semaine. Envoi annulé.",
      );
      return;
    }

    // Structure HTML des articles
    let articlesTemplateHtml = "";
    recentArticles.forEach((article) => {
      articlesTemplateHtml += `
                <div style="padding: 15px; margin-bottom: 20px; border: 1px solid #eaeaea; border-radius: 8px; background-color: #f9f9f9;">
                    <h3 style="color: #FF6B00; margin-top: 0; font-family: Arial, sans-serif;">${article.title}</h3>
                    <p style="color: #666; font-size: 14px; line-height: 1.5; font-family: Arial, sans-serif;">
                        ${article.description || (article.content ? article.content.substring(0, 150) + "..." : "")}
                    </p>
                    <a href="${ENV.FRONT_URL}/detail_article/${article._id}" 
                       style="background-color: #1D428A; color: #ffffff; padding: 8px 16px; text-decoration: none; border-radius: 4px; display: inline-block; font-size: 13px; font-weight: bold; font-family: Arial, sans-serif;">
                       Lire l'article
                    </a>
                </div>
            `;
    });

    // Contenu global du mail HTML
    const finalEmailHtml = `
            <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333; padding: 20px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px;">
                <h1 style="color: #1D428A; text-align: center; font-size: 24px; margin-bottom: 5px;">🏀 Toute l'actualité de Basket Mag</h1>
                <p style="text-align: center; color: #718096; font-size: 14px; margin-bottom: 25px;">Retrouvez le condensé des derniers articles mis en ligne récemment.</p>
                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin-bottom: 25px;" />
                
                <div style="margin-top: 25px;">
                    ${articlesTemplateHtml}
                </div>
                
                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 30px 0;" />
                <p style="font-size: 11px; color: #999; text-align: center; line-height: 1.4;">
                    Cet e-mail est envoyé automatiquement. Si vous ne souhaitez plus recevoir notre récapitulatif, 
                    vous pouvez modifier vos préférences depuis votre <a href="${ENV.FRONT_URL}/profil" style="color: #1D428A; text-decoration: underline;">Espace Profil</a>.
                </p>
            </div>
        `;

    // Archivage de l'historique de la newsletter globale (modèle newsletter.model.js)
    const savedNewsletter = await ModelNewsletter.create({
      email: "newsletter-hebdo@basket-mag.demo",
      title: `Toute l'actualité de Basket Mag 🏀 - ${new Date().toLocaleDateString("fr-FR")}`,
      content: finalEmailHtml,
    });

    // Envoi unitaire aux abonnés et enregistrement de l'historique de réception (received.model.js)
    for (const user of subscribers) {
      try {
        await transporter.sendMail({
          from: '"Basket Mag 🏀" <newsletter@basket-mag.demo>',
          to: user.email,
          subject: "🏀 Toute l'actualité de Basket Mag !",
          html: finalEmailHtml,
        });

        // Écriture du lien de réception en BDD
        await ModelReceived.create({
          fkUser: user._id,
          fkNewsletter: savedNewsletter._id,
        });

        console.log(
          `✉️ Mail envoyé et historisé avec succès pour : ${user.email}`,
        );
      } catch (mailError) {
        console.error(
          `❌ Échec de la distribution du mail pour ${user.email} :`,
          mailError.message,
        );
      }
    }

    console.log(
      `✅ [CRON] Fin de traitement. Newsletter distribuée à ${subscribers.length} utilisateur(s).`,
    );
  } catch (globalError) {
    console.error(
      "🚨 Erreur critique lors de l'exécution du service de newsletter :",
      globalError.message,
    );
  }
});
