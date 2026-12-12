const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
    },
});

const sendMail = async (to, subject, html) => {
    try {
        await transporter.sendMail({
            from: '"Basket Mag" <no-reply@basket-mag.demo>',
            to,
            subject,
            html,
        });
        console.log("Email envoyé");
    } catch (error) {
        console.log("Erreur envoi email : ", error)
    }
}

module.exports = { transporter, sendMail};