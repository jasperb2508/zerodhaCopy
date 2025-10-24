// const {Schema} = require("mongoose");

// const HoldingsSchema = new Schema({
//     name: String,
//     qty: Number,
//     avg: Number,
//     price: Number,
//     net: String,
//     day: String,
// });

// module.exports = { HoldingsSchema };


// updated code:

const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
    userId: { // <-- Add user ID
        type: Schema.Types.ObjectId,
        ref: 'User', // Reference to the User model
        required: true,
        index: true // Add an index for faster lookups by user
    },
    name: String,
    qty: Number,
    avg: Number,
    price: Number, // This should represent the Last Traded Price (LTP)
    // 'net' and 'day' changes are calculated dynamically, 
    // storing them might lead to stale data. Let's remove them for now.
    // net: String, 
    // day: String, 
});

module.exports = { HoldingsSchema };