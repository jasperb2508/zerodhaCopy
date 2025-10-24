// require('dotenv').config();

// const express = require("express");
// const mongoose = require('mongoose');
// const bodyParser = require('body-parser');
// const cors = require('cors');

// const {HoldingsModel}=require('./model/HoldingsModel');

// const { PositionsModel } = require('./model/PositionsModel');
// const {OrdersModel} = require('./model/OrdersModel');

// const PORT = process.env.PORT || 3002;
// const uri = process.env.MONGO_URL;

// const app = express();

// app.use(cors());
// app.use(bodyParser.json());

// // app.get('/addHoldings', async(req,res) =>{
// //     let tempHoldings=[
// //   {
// //     name: "BHARTIARTL",
// //     qty: 2,
// //     avg: 538.05,
// //     price: 541.15,
// //     net: "+0.58%",
// //     day: "+2.99%",
// //   },
// //   {
// //     name: "HDFCBANK",
// //     qty: 2,
// //     avg: 1383.4,
// //     price: 1522.35,
// //     net: "+10.04%",
// //     day: "+0.11%",
// //   },
// //   {
// //     name: "HINDUNILVR",
// //     qty: 1,
// //     avg: 2335.85,
// //     price: 2417.4,
// //     net: "+3.49%",
// //     day: "+0.21%",
// //   },
// //   {
// //     name: "INFY",
// //     qty: 1,
// //     avg: 1350.5,
// //     price: 1555.45,
// //     net: "+15.18%",
// //     day: "-1.60%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "ITC",
// //     qty: 5,
// //     avg: 202.0,
// //     price: 207.9,
// //     net: "+2.92%",
// //     day: "+0.80%",
// //   },
// //   {
// //     name: "KPITTECH",
// //     qty: 5,
// //     avg: 250.3,
// //     price: 266.45,
// //     net: "+6.45%",
// //     day: "+3.54%",
// //   },
// //   {
// //     name: "M&M",
// //     qty: 2,
// //     avg: 809.9,
// //     price: 779.8,
// //     net: "-3.72%",
// //     day: "-0.01%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "RELIANCE",
// //     qty: 1,
// //     avg: 2193.7,
// //     price: 2112.4,
// //     net: "-3.71%",
// //     day: "+1.44%",
// //   },
// //   {
// //     name: "SBIN",
// //     qty: 4,
// //     avg: 324.35,
// //     price: 430.2,
// //     net: "+32.63%",
// //     day: "-0.34%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "SGBMAY29",
// //     qty: 2,
// //     avg: 4727.0,
// //     price: 4719.0,
// //     net: "-0.17%",
// //     day: "+0.15%",
// //   },
// //   {
// //     name: "TATAPOWER",
// //     qty: 5,
// //     avg: 104.2,
// //     price: 124.15,
// //     net: "+19.15%",
// //     day: "-0.24%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "TCS",
// //     qty: 1,
// //     avg: 3041.7,
// //     price: 3194.8,
// //     net: "+5.03%",
// //     day: "-0.25%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "WIPRO",
// //     qty: 4,
// //     avg: 489.3,
// //     price: 577.75,
// //     net: "+18.08%",
// //     day: "+0.32%",
// //   },
// // ];

// // tempHoldings.forEach((item) =>{
// //    let newHolding = new HoldingsModel({
// //     name: item.name,
// //     qty: item.qty,
// //     avg: item.avg,
// //     price: item.price,
// //     net: item.net,
// //     day: item.day,
// //    });

// //    newHolding.save();
// // });
// // res.send("Done!");
// // });


// // app.get("/addPositions", async (req,res) =>{
// // let tempPositions =[
// //   {
// //     product: "CNC",
// //     name: "EVEREADY",
// //     qty: 2,
// //     avg: 316.27,
// //     price: 312.35,
// //     net: "+0.58%",
// //     day: "-1.24%",
// //     isLoss: true,
// //   },
// //   {
// //     product: "CNC",
// //     name: "JUBLFOOD",
// //     qty: 1,
// //     avg: 3124.75,
// //     price: 3082.65,
// //     net: "+10.04%",
// //     day: "-1.35%",
// //     isLoss: true,
// //   },
// // ];

// // tempPositions.forEach((item) =>{
// // let newPosition = new PositionsModel({
// //     product: item.product,
// //     name: item.name,
// //     qty: item.qty,
// //     avg: item.avg,
// //     price: item.price,
// //     net: item.net,
// //     day: item.day,
// //     isLoss: item.isLoss,
// // });

// // newPosition.save();
// // });
// // res.send("Done!");
// // });


// app.get('/allHoldings', async(req,res) =>{
//     let allHoldings = await HoldingsModel.find({});
//     res.json(allHoldings);
// });

// app.get('/allPositions', async(req,res) =>{
//     let allPositions = await PositionsModel.find({});
//     res.json(allPositions);
// });

// app.post('/newOrder', async(req,res) =>{
//  let newOrder = new OrdersModel({
//      name: req.body.name,
//     qty: req.body.qty,
//     price: req.body.price,
//     mode: req.body.mode,
//  });

//  newOrder.save();

//  res.send("Order saved!");
// });

// app.listen(PORT, () =>{
//     console.log("App started!");
//     mongoose.connect(uri);
//     console.log("DB connected!");
// });





// 2nd code:

// require('dotenv').config();

// const express = require("express");
// const mongoose = require('mongoose');
// // const bodyParser = require('body-parser'); // No longer needed
// const cors = require('cors');

// const { HoldingsModel } = require('./model/HoldingsModel');
// const { PositionsModel } = require('./model/PositionsModel');
// const { OrdersModel } = require('./model/OrdersModel');

// const PORT = process.env.PORT || 3002;
// const uri = process.env.MONGO_URL;

// const app = express();

// // --- Middleware ---
// app.use(cors());
// // Use the built-in express.json() instead of bodyParser
// app.use(express.json()); 

// // --- Routes ---

// // Added try...catch for error handling
// app.get('/allHoldings', async (req, res) => {
//   try {
//     let allHoldings = await HoldingsModel.find({});
//     res.json(allHoldings);
//   } catch (error) {
//     console.error("Error fetching holdings:", error);
//     res.status(500).json({ message: "Server error fetching holdings" });
//   }
// });

// // Added try...catch for error handling
// app.get('/allPositions', async (req, res) => {
//   try {
//     let allPositions = await PositionsModel.find({});
//     res.json(allPositions);
//   } catch (error) {
//     console.error("Error fetching positions:", error);
//     res.status(500).json({ message: "Server error fetching positions" });
//   }
// });

// // Added try...catch for error handling
// app.post('/newOrder', async (req, res) => {
//   try {
//     let newOrder = new OrdersModel({
//       name: req.body.name,
//       qty: req.body.qty,
//       price: req.body.price,
//       mode: req.body.mode,
//     });

//     // Wait for the order to actually save
//     await newOrder.save(); 

//     res.status(201).json({ message: "Order saved!", order: newOrder });
//   } catch (error) {
//     console.error("Error saving new order:", error);
//     res.status(500).json({ message: "Server error saving order" });
//   }
// });


// // --- Start Server ---
// // This new function connects to DB *first*, then starts the server.
// const startServer = async () => {
//   try {
//     // 1. Connect to MongoDB
//     await mongoose.connect(uri);
//     console.log("DB connected!");

//     // 2. Start the Express server *after* DB is connected
//     app.listen(PORT, () => {
//       console.log(`Server listening on port ${PORT}`);
//     });
//   } catch (error) {
//     console.error("Failed to connect to database:", error);
//     process.exit(1); // Exit the process if DB connection fails
//   }
// };

// // Run the function to start everything
// startServer();




// 3rd updated code:

// ... (keep all imports and Passport/Session config from the previous step) ...

// const { HoldingsModel } = require('./model/HoldingsModel');
// const { PositionsModel } = require('./model/PositionsModel');
// const { OrdersModel } = require('./model/OrdersModel');
// const { UserModel } = require('./model/UserModel'); 
// --- NEW, CORRECTED CODE ---
// --- NEW, CORRECTED CODE ---
const { HoldingsModel } = require('./model/HoldingsModel');
const { PositionsModel } = require('./model/PositionsModel');
const { OrdersModel } = require('./model/OrdersModel');
// This one is inside the 'schemas' folder and named 'UserSchema'
const { UserModel } = require('./schemas/UserSchema');

const express = require('express');
const app = express(); // <-- This line is probably missing

// --- Middleware (keep ensureAuthenticated) ---
function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next(); // User is logged in, proceed
    }
    res.status(401).json({ message: "Unauthorized. Please log in." });
}

// --- Routes ---

// GET Holdings (Fetch holdings for the logged-in user)
app.get('/allHoldings', ensureAuthenticated, async (req, res) => {
    try {
        // Find holdings belonging to the currently logged-in user
        let userHoldings = await HoldingsModel.find({ userId: req.user._id }); 
        res.json(userHoldings);
    } catch (error) {
        console.error("Error fetching holdings:", error);
        res.status(500).json({ message: "Server error fetching holdings" });
    }
});

// GET Positions (Fetch positions for the logged-in user - Placeholder for now)
app.get('/allPositions', ensureAuthenticated, async (req, res) => {
     // TODO: Implement Positions logic similarly to Holdings, likely storing userId
    try {
        // Find positions belonging to the currently logged-in user
        // Example: let userPositions = await PositionsModel.find({ userId: req.user._id });
        let allPositions = await PositionsModel.find({}); // Placeholder
        res.json(allPositions);
    } catch (error) {
        console.error("Error fetching positions:", error);
        res.status(500).json({ message: "Server error fetching positions" });
    }
});


// POST New Order (Buy Logic Implementation)
app.post('/newOrder', ensureAuthenticated, async (req, res) => {
    const { name, qty, price, mode } = req.body;
    const userId = req.user._id; // Get user ID from the logged-in session

    // --- Basic Input Validation ---
    if (!name || !qty || !price || !mode) {
        return res.status(400).json({ message: "Missing order details (name, qty, price, mode)" });
    }
    const quantity = parseInt(qty, 10);
    const orderPrice = parseFloat(price);
    if (isNaN(quantity) || quantity <= 0 || isNaN(orderPrice) || orderPrice < 0) {
         return res.status(400).json({ message: "Invalid quantity or price" });
    }
    // --- End Validation ---

    if (mode.toUpperCase() === "BUY") {
        try {
            // --- TODO: Simulate getting LTP ---
            // In a real app, fetch LTP from an API or database.
            // For now, we'll just use the price sent in the request as the LTP.
            // This isn't realistic but allows us to proceed.
            const ltp = orderPrice; // Using order price as LTP for simulation
            // --- End LTP Simulation ---

            // --- TODO: Check Funds (Skipping for now) ---
            // const user = await UserModel.findById(userId);
            // if (!user || user.funds < quantity * orderPrice) {
            //     return res.status(400).json({ message: "Insufficient funds" });
            // }
            // --- End Funds Check ---


            // --- Find existing holding for this user and stock ---
            let existingHolding = await HoldingsModel.findOne({ userId: userId, name: name });

            if (existingHolding) {
                // --- Update existing holding ---
                const currentTotalValue = existingHolding.avg * existingHolding.qty;
                const orderTotalValue = orderPrice * quantity;
                
                const newQuantity = existingHolding.qty + quantity;
                const newAveragePrice = (currentTotalValue + orderTotalValue) / newQuantity;

                existingHolding.qty = newQuantity;
                existingHolding.avg = newAveragePrice;
                existingHolding.price = ltp; // Update LTP
                await existingHolding.save();
                console.log(`Updated holding for ${name}: Qty ${newQuantity}, Avg ${newAveragePrice.toFixed(2)}`);

            } else {
                // --- Create new holding ---
                existingHolding = new HoldingsModel({
                    userId: userId,
                    name: name,
                    qty: quantity,
                    avg: orderPrice,
                    price: ltp, // Store LTP
                });
                await existingHolding.save();
                console.log(`Created new holding for ${name}: Qty ${quantity}, Avg ${orderPrice.toFixed(2)}`);
            }

            // --- Record the Order ---
            let newOrder = new OrdersModel({
                userId: userId, // Add userId to the order
                name: name,
                qty: quantity,
                price: orderPrice,
                mode: mode.toUpperCase(),
                status: 'EXECUTED' // Add a status
            });
            await newOrder.save();

             // --- TODO: Update User Funds (Skipping for now) ---
             // user.funds -= quantity * orderPrice;
             // await user.save();
             // --- End Update Funds ---


            res.status(201).json({ message: "Buy order executed successfully!", order: newOrder, holding: existingHolding });

        } catch (error) {
            console.error("Error processing buy order:", error);
            res.status(500).json({ message: "Server error processing buy order" });
        }
    } else if (mode.toUpperCase() === "SELL") {
        // --- TODO: Implement Sell Logic ---
        console.log("Sell order received (logic not implemented yet)");
        res.status(501).json({ message: "Sell functionality not implemented yet" });
        // Similar steps: Check holding, check qty, update/delete holding, record order, update funds.
    } else {
       
        res.status(400).json({ message: "Invalid order mode (must be BUY or SELL)" });
    }

    // Define a port for your backend server.
// 8080 is a good choice to avoid conflicts.
const PORT = process.env.PORT || 8080;

// This is the line that starts the server
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
});


// ... (Keep Authentication routes: /signup, /login, /logout, /current-user) ...

// ... (Keep startServer function and call) ...