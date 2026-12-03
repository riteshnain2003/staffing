import "dotenv/config"
import nodemailer from 'nodemailer';

const sendEmail = async ({ to, subject, html }) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS
    }
  });

  await transporter.sendMail({
    from: `"web in cube Admin" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html
  });
};

export default sendEmail;