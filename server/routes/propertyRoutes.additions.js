// 1) Gubbaa irra import kana dabali:
import { upload } from "../middleware/upload.js";
import { getMyProperties, createProperty } from "../controllers/propertyController.js";

// 2) Route lamaan kana router.get("/:id", ...) DURA kaa'i ("mine" akka id akka hin dubbifamneef):
router.get("/mine", protect, authorize("landlord", "admin"), getMyProperties);
router.post("/", protect, authorize("landlord", "admin"), upload.array("images", 6), createProperty);

// 3) server.js keessatti, app.use("/api/auth", ...) dura kana dabali:
//    app.use("/uploads", express.static("uploads"));