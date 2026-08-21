const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    nomi: String ,
    muallif: String ,
    janr : String , 
    sahifalarsoni: Number , 
    sotuvdaBor : Boolean ,
    user: {
        type: mongoose.Schema.Types.ObjectId ,
        ref: "User"
    }
});

module.exports = mongoose.model("Book" , bookSchema);