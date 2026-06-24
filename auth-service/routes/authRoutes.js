const express = require("express");
const axios = require("axios");
const jwt = require("jsonwebtoken");

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const response = await axios.post(
      "http://localhost:5001/api/users/validate-user",
      req.body
    );

    const user = response.data.user;

    // Send Email
    await axios.post(
      "http://localhost:5002/api/notifications/send-login-email",
      {
        username: user.username,
        email: user.email,
      }
    );

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    global.io.emit("loginSuccess", {
  username: user.username,
  message: "User Login Successful",
  timestamp: new Date(),
});

    return res.json({
      success: true,
      token,
      user,
      message: "Login Successful",
    });

  } catch (error) {
    console.log(error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid Credentials",
    });
  }
});

module.exports = router;