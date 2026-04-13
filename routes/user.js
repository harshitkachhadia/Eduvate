// const express = require("express");
// const router = express.Router;

const { Router } = require("express");

const userRouter = Router(); // function

userRouter.post("/signup", (req, res) => {
  res.json({
    message: "signup endpoint",
  });
});

userRouter.post("/signin", (req, res) => {
  res.json({
    message: "signin endpoint",
  });
});

userRouter.get("/purchases", (req, res) => {
  res.json({
    message: "user purchases endpoint",
  });
});

module.exports = {
  userRouter: userRouter,
};
