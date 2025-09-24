import express from "express";

// Import all existing controller functions and the new cart functions
import { 
    create, 
    reguser, 
    loginUser, 
    getAllProducts, 
    getAllUsers, 
    update, 
    deleteProduct, 
    deleteUser, 
    getUserCart,      // <-- New Cart Function
    addToCart,        // <-- New Cart Function
    removeFromCart,   // <-- New Cart Function
    updateCartQuantity // <-- New Cart Function
} from "../controller/userController.js";

import authenticateToken from "../middleware/auth.js"; // <-- Import the authentication middleware

const route = express.Router();

// Existing Routes
route.post("/create", create);
route.post("/register", reguser);
route.post("/login", loginUser);
route.get("/products", getAllProducts);
route.get("/user", getAllUsers);
route.put("/update/:id", update);
route.delete("/deleteProduct/:id", deleteProduct);
route.delete("/deleteUser/:id", deleteUser);

// ------------------------------------------------------------------
// ADD THE NEW CART ROUTES HERE, PROTECTED BY AUTHENTICATION
// ------------------------------------------------------------------
route.get("/cart", authenticateToken, getUserCart);
route.post("/cart", authenticateToken, addToCart);
route.delete("/cart/:itemId", authenticateToken, removeFromCart);
route.put("/cart/:itemId", authenticateToken, updateCartQuantity);

export default route;