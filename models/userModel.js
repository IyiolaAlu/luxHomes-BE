const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validate = require("validator");
const { default: isEmail } = require("validator/lib/isEmail");

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: [true, "Enter your First Name"] },
  lastName: { type: String, required: [true, "Enter your Last Name"] },
  profileImage: { type: String },
  state: { type: String, required: [true, "Enter a state"] },
  email: {
    type: String,
    required: [true, 'Enter an Email'],
    validate: [isEmail, "Enter a valid email"],
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, "Enter a password"],
    minlength: [6, "Minimum password length is 6 character"],
  },
  role: {
    type: String,
    enum: ["agent", "customer"],
    default: "customer",
  },
  isAdmin: { type: Boolean, default: false },
});

userSchema.pre("save", async function () {
  const salt = await bcrypt.genSalt();
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) {
    const error = new Error("Incorrect email");
    error.field = "email";
    throw error;
  }

  const auth = await bcrypt.compare(password, user.password);
  if (!auth) {
    const error = new Error("Incorrect password");
    error.field = "password";
    throw error;
  }

  return user;
};

module.exports = mongoose.model("User", userSchema);
