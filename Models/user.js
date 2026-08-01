const mongoose = require ("mongoose");


const userSchema = new mongoose.Schema({
    fullName: String,
    email:  String,
    phone: String,
    gender: String,
    age: String,
    danceStyle: String,
    password: String,
    confirmPassword: String
});

module.exports = mongoose.model("User",userSchema);