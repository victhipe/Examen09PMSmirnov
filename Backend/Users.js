const {Schema, model} = require("mongoose");

const userSchema = new Schema({
    email: {type: String, unique: true},
    login: {type: String, unique: true},
    password: String,
    fullname: String,
    phone:  {type: Number, unique: true},
    adres:{type: String, default:""},
    role: {type: String, default:"user", enum: ['admin', "user"]}
})
module.exports = model("Users",userSchema, "Users" )