const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
  favSubject: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
  collegeYear: {
    type: Number,
  },
  teacherName: {
    type: String,
  },
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
