const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    ism: String ,
    yosh: Number ,
    kasb: String,
    role: {
      type: String,
      default: "user"
    }

});

module.exports = mongoose.model("User" , userSchema);
