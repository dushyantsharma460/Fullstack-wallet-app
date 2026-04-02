const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://ChintuDB:8059056412@cluster0.dhftten.mongodb.net/paytm");

const userSchema = new mongoose.Schema({
    name: String,
    username: String,
    password: String
});

const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    balance: {
        type: Number,
        required: true
    }
});

const User = mongoose.model("User", userSchema);
const Account = mongoose.model("Account", accountSchema);

module.exports = { User, Account };