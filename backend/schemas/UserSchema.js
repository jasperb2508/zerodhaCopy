const { Schema } = require("mongoose");
const passportLocalMongoose = require('passport-local-mongoose');

const UserSchema = new Schema({
    // passport-local-mongoose adds 'username' and 'hash'/'salt' fields automatically
    
    // You can add other fields specific to your user here
    // For example:
    email: {
        type: String,
        unique: true, // Ensure emails are unique
        // required: true // Uncomment if email is mandatory
    },
    funds: {
        type: Number,
        default: 100000 // Starting funds for simulation
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
    // Add other fields like name, etc. if needed
});

// Plugin to add Passport functionalities (username, password hashing, methods)
UserSchema.plugin(passportLocalMongoose);

module.exports = { UserSchema };