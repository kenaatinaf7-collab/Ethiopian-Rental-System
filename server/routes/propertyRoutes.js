import express from "express";
import {
  getProperties, getProperty, getMyProperties,
  createProperty, updateProperty, deleteProperty,
} from "../controllers/propertyController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getProperties);
router.get("/mine", protect, getMyProperties); // must come BEFORE "/:id"
router.get("/:id", getProperty);

router.post("/", protect, authorize("landlord", "broker", "admin"), createProperty);
router.put("/:id", protect, authorize("landlord", "broker", "admin"), updateProperty);
router.delete("/:id", protect, authorize("landlord", "broker", "admin"), deleteProperty);

export default router;