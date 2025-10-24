import React, { useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, onClose }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  const handleBuyClick = () => {
    axios.post("http://localhost:3002/newOrder", {
      name: uid,
      qty: stockQuantity,
      price: stockPrice,
      mode: "BUY",
    });
    onClose();
  };

  const handleCancelClick = () => {
    onClose();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <button className="btn btn-blue" onClick={handleBuyClick}>
            Buy
          </button>
          <button className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

BuyActionWindow.propTypes = {
  uid: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default BuyActionWindow;








// updated code:

// import React, { useState } from "react";
// import PropTypes from "prop-types";
// import axios from "axios";
// import "./BuyActionWindow.css";
// import { useAuth } from "../AuthContext"; // <-- 1. Import the auth hook

// const BuyActionWindow = ({ uid, onClose }) => {
//   const [stockQuantity, setStockQuantity] = useState(1);
//   const [stockPrice, setStockPrice] = useState(0.0);
//   const { currentUser } = useAuth(); // <-- 2. Get the logged-in user

//   const handleBuyClick = async () => { // <-- 3. Make the function async
//     if (!currentUser) {
//       alert("You must be logged in to place an order.");
//       return;
//     }

//     try {
//       // 4. Get the user's auth token
//       const token = await currentUser.getIdToken();

//       // 5. Send the request to the correct port (8080)
//       const response = await axios.post(
//         "http://localhost:8080/newOrder", // <-- 6. The URL is fixed
//         {
//           // Your order data
//           name: uid,
//           qty: stockQuantity,
//           price: stockPrice,
//           mode: "BUY",
//         },
//         {
//           // 7. Send the token in the headers for authentication
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       console.log(response.data.message); // "Buy order executed successfully!"
//       onClose(); // Close the window on success

//     } catch (error) {
//       // 8. Add error handling
//       console.error("Error placing order:", error);
//       if (error.response) {
//         // Show the error message from the backend (e.g., "Insufficient funds")
//         alert(`Error: ${error.response.data.message}`);
//       } else {
//         alert("Failed to place order. Check console for details.");
//       }
//     }
//   };

//   const handleCancelClick = () => {
//     onClose();
//   };

//   // Your UI code (no changes needed)
//   return (
//     <div className="container" id="buy-window" draggable="true">
//       <div className="regular-order">
//         <div className="inputs">
//           <fieldset>
//             <legend>Qty.</legend>
//             <input
//               type="number"
//               name="qty"
//               id="qty"
//               onChange={(e) => setStockQuantity(e.target.value)}
//               value={stockQuantity}
//             />
//           </fieldset>
//           <fieldset>
//             <legend>Price</legend>
//             <input
//               type="number"
//               name="price"
//               id="price"
//               step="0.05"
//               onChange={(e) => setStockPrice(e.target.value)}
//               value={stockPrice}
//             />
//           </fieldset>
//         </div>
//       </div>

//       <div className="buttons">
//         <span>Margin required ₹140.65</span>
//         <div>
//           <button className="btn btn-blue" onClick={handleBuyClick}>
//             Buy
//           </button>
//           <button className="btn btn-grey" onClick={handleCancelClick}>
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// BuyActionWindow.propTypes = {
//   uid: PropTypes.string.isRequired,
//   onClose: PropTypes.func.isRequired,
// };

// export default BuyActionWindow;