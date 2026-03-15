require('dotenv').config();

const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_APIKEY);

async function sendEmail(to, subject, html) {
  try {
    const response = await resend.emails.send({
      from: "onboarding@resend.dev",
      to,
      subject,
      html
    });

    return response;
  } catch (error) {
    console.error(error);
  }
}

module.exports = sendEmail;