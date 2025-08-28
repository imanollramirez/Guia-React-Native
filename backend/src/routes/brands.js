import express from "express";
import brandsController from "../controllers/brandsController.js";
import multer from "multer";

const router = express.Router();

// Configure a local folder to save the images
const upload = multer({dest: "public/"});

router.route("/")
.get(brandsController.getAllBrands)
.post(upload.single("image"), brandsController.insertBrands);

router.route("/:id")
.put(upload.single("image"), brandsController.updateBrands)
.delete(brandsController.deleteBrands);

export default router;