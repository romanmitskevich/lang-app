import nodemailer from "nodemailer";
import { mailLanguages } from "../utils/constants.js";

const mailTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false, // if true the connection will use TLS when connecting to server 
    tls: {
        rejectUnauthorized: false
    },
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
});

const sendActivationLink = async (toMail, link, lang) => {
    await mailTransporter.sendMail({
        from: process.env.SMTP_USER,
        to: toMail,
        subject: `${mailLanguages.messageUrlLang[lang]} ${process.env.SITE_URL} `,
        text: "",
        html:
            `
                <div>
                    <h2>${mailLanguages.messageHeaderLang[lang]}:</h2>
                    <a href="${link}">${link}</a>
                </div>
            `
    }, (err) => console.log(err));
}

export { sendActivationLink };