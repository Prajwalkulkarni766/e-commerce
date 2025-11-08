import express from "express";
import { protect } from "../middleware/auth.js";
import { addAddress, getAddresses, deleteAddress } from "../controllers/addressController.js";

const router = express.Router();

router.post("/", protect, addAddress);
router.get("/", protect, getAddresses);
router.delete("/:id", protect, deleteAddress);

export default router;
