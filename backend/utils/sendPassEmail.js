const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: 465,
  secure: true,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const sendPassEmail = async (pass, pdfPath) => {
  try {
    await transporter.sendMail({
      from: `"${pass.agencyId.name}" ${process.env.MAIL_USER}`,
      to: pass.visitorEmail,
      subject: `Your Visitor Badge - ${pass.passCode}`,
      text: `Hello ${pass.visitorName},\n\nAttached is your visitor badge.\n\nRegards,\n${pass.agencyId.name}`,
      attachments: [
        {
          filename: `${pass.passCode}.pdf`,
          path: pdfPath,
        },
      ],
    });
    console.log("Email sent successfully");
  } catch (err) {
    console.error("Error sending email:", err);
  }
};

module.exports = sendPassEmail;
