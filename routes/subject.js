const express = require("express");
const router = express.Router();
const Subject = require("../models/subject");
const { isLoggedIn, validateSubject } = require("../middleware/validate");

// GET /subject — list all subjects
router.get("/", isLoggedIn, async (req, res) => {
  const subjects = await Subject.find({});
  res.render("subjects/index", { subjects });
});

// GET /subject/new — show create form
router.get("/new", isLoggedIn, (req, res) => {
  res.render("subjects/new");
});

// POST /subject — create new subject
router.post("/", isLoggedIn, validateSubject, async (req, res) => {
  const subject = new Subject(req.body.subject);
  await subject.save();
  req.flash("success", "Subject created!");
  res.redirect("/subject");
});

// GET /subject/:id — show single subject
router.get("/:id", isLoggedIn, async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  if (!subject) {
    req.flash("error", "Subject not found");
    return res.redirect("/subject");
  }
  res.render("subjects/show", { subject });
});

// GET /subject/:id/edit — show edit form
router.get("/:id/edit", isLoggedIn, async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  if (!subject) {
    req.flash("error", "Subject not found");
    return res.redirect("/subject");
  }
  res.render("subjects/edit", { subject });
});

// PUT /subject/:id — update subject (subjectName cannot be changed)
router.put("/:id", isLoggedIn, validateSubject, async (req, res) => {
  const { id } = req.params;
  const { price, image, teacherName, units } = req.body.subject;
  await Subject.findByIdAndUpdate(id, { price, image, teacherName, units });
  req.flash("success", "Subject updated!");
  res.redirect(`/subject/${id}`);
});

// DELETE /subject/:id — delete subject
router.delete("/:id", isLoggedIn, async (req, res) => {
  await Subject.findByIdAndDelete(req.params.id);
  req.flash("success", "Subject deleted!");
  res.redirect("/subject");
});

module.exports = router;
