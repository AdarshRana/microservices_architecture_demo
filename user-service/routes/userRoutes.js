const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.post("/validate-user", async (req, res) => {
  try {
    console.log("Request Body:", req.body);

    const users = await User.find();

    console.log("Users In DB:", users);

    const { username, password } = req.body;

    const user = await User.findOne({
      username,
      password,
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    return res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;