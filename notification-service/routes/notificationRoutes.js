const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

router.post("/send-login-email", async (req, res) => {
  try {
    console.log("HOST:", process.env.MAILTRAP_HOST);
    console.log("PORT:", process.env.MAILTRAP_PORT);
    console.log("USER:", `[${process.env.MAILTRAP_USER}]`);
    console.log(
      "PASS LENGTH:",
      process.env.MAILTRAP_PASS?.length
    );

    const { email, username } = req.body;

    const transporter = nodemailer.createTransport({
      host: process.env.MAILTRAP_HOST,
      port: Number(process.env.MAILTRAP_PORT),
      secure: false,
      auth: {
        user: process.env.MAILTRAP_USER.trim(),
        pass: process.env.MAILTRAP_PASS.trim(),
      },
    });

    await transporter.verify();

    console.log("SMTP Connection Successful");

    await transporter.sendMail({
  from: "noreply@microservice-demo.com",
  to: email,
  subject: "Verify Your Login",

  html: `
<div style="font-family:Arial;padding:20px">

<h2>Hello ${username}</h2>

<p>
Your login request was successful.
</p>

<p>
Click below to verify login.
</p>

<a
 href="http://localhost:5173/verify?username=${username}"
 style="
 background:#2563eb;
 color:white;
 padding:12px 20px;
 border-radius:8px;
 text-decoration:none;
 "
>
 Verify Login
</a>

</div>
`
});

    return res.json({
      success: true,
      message: "Email Sent Successfully",
    });

  } catch (error) {
    console.log("MAIL ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;