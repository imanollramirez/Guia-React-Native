import express from "express";
import provicersController from "../controllers/providersController.js";
import multer from "multer";

const router = express.Router();

// Configure a local folder to save the images
const upload = multer({dest: "public/"});

router.route("/")
.get(provicersController.getAllProviders)
.post(upload.single("image"), provicersController.insertProviders);

export default router;