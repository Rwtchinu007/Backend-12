const express = require("express");
const userModel = require("../models/user.model");
const authRouter = express.Router();
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const userExistOrNot = await userModel.findOne({ email });
  if (userExistOrNot) {
    return res.status(409).json({
      message: "User already exists",
    });
  }
  const hash = crypto.createHash("sha256").update(password).digest("hex");

  const user = await userModel.create({
    name,
    email,
    password: hash,
  });

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_TOKEN,
    { expiresIn: "1h" },
  );

  res.cookie("token", token);
  res.status(201).json({
    message: "User registered successfully",
    user,
    token,
  });
});

authRouter.get("/get-me", async (req, res) => {
  const token = req.cookies.token;
  const decoded = jwt.verify(token, process.env.JWT_TOKEN);
  //   console.log(decoded);
  const user = await userModel.findById(decoded.id);
  res.json({
    name: user.name,
    email: user.email,
  });
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  const hash = crypto.createHash("sha256").update(password).digest("hex");
  //   console.log(hash);
  const isvalidPassword = hash === user.password;
  if (!isvalidPassword) {
    return res.status(401).json({
      message: "invalid password",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_TOKEN,
    { expiresIn: "1h" },
  );

  res.cookie("token", token);

  res.json({
    message:"user logged in successfully",user,token
  })
});

module.exports = authRouter;
