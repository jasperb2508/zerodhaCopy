const { model } = require("mongoose");
const { UserSchema } = require("../schemas/UserSchema");

// The first argument 'User' will be the name of the collection in MongoDB (pluralized to 'users')
const UserModel = model("User", UserSchema); 

module.exports = { UserModel };
