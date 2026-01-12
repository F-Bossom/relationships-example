const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
  name: String,
  type: String,
  color: String,
  birthday: String,
})

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  pets: [petSchema]
});

const User = mongoose.model("User", userSchema);


module.exports = User;
