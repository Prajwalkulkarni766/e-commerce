import express from "express";
import { protect } from "../middleware/auth.js";
import { addToCart, removeFromCart, getCart, updateCartItem } from "../controllers/cartController.js";

const router = express.Router();

router.post("/", protect, addToCart);
router.get("/", protect, getCart);
router.put("/:id", protect, updateCartItem);
router.delete("/:id", protect, removeFromCart);

export default router;
