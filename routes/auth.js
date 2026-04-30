const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user");
const { validateUser } = require("../middleware/validate");

router.get("/register", (req, res) => {
  res.render("auth/register");
});

router.post("/register", validateUser, async (req, res) => {
  try {
    const { username, password, favSubject, age, collegeYear, teacherName } =
      req.body;
    const user = new User({ username, favSubject, age, collegeYear, teacherName });
    const registered = await User.register(user, password);
    req.login(registered, (err) => {
      if (err) return next(err);
      req.flash("success", `Welcome, ${registered.username}!`);
      res.redirect("/subject");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/register");
  }
});

router.get("/login", (req, res) => {
  res.render("auth/login");
});

router.post(
  "/login",
  passport.authenticate("local", {
    failureFlash: true,
    failureRedirect: "/login",
  }),
  (req, res) => {
    req.flash("success", `Welcome back, ${req.user.username}!`);
    res.redirect("/subject");
  }
);

router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success", "Logged out successfully");
    res.redirect("/login");
  });
});

module.exports = router;
