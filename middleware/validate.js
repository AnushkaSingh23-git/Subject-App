const Joi = require("joi");

const subjectSchemaJoi = Joi.object({
  subject: Joi.object({
    subjectName: Joi.string().trim().required(),
    price: Joi.number().required().min(0),
    image: Joi.string().allow("", null),
    teacherName: Joi.string().allow("", null),
    units: Joi.number().required().min(1),
  }).required(),
});

const userSchemaJoi = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
  favSubject: Joi.string().required(),
  age: Joi.number().allow("", null),
  collegeYear: Joi.number().allow("", null),
  teacherName: Joi.string().allow("", null),
});

module.exports.validateSubject = (req, res, next) => {
  const { error } = subjectSchemaJoi.validate(req.body);
  if (error) {
    const msg = error.details.map((d) => d.message).join(", ");
    req.flash("error", msg);
    return res.redirect("back");
  }
  next();
};

module.exports.validateUser = (req, res, next) => {
  const { error } = userSchemaJoi.validate(req.body);
  if (error) {
    const msg = error.details.map((d) => d.message).join(", ");
    req.flash("error", msg);
    return res.redirect("back");
  }
  next();
};

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "You must be logged in");
    return res.redirect("/login");
  }
  next();
};
