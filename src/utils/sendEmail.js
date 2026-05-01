import nodemailer from "nodemailer";

export const sendEmail = async (email, token) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const url = `http://localhost:5000/api/auth/verify/${token}`;

  await transporter.sendMail({
    from: "Auth App",
    to: email,
    subject: "Verify Email",
    html: `<a href="${url}">Click to verify</a>`,
  });
};