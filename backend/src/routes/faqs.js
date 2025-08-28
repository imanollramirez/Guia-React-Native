import faqsController from "../controllers/faqsController.js";
import express from "express";

const router = express.Router();

router.route("/")
.get(faqsController.getAllFaqs)
.post(faqsController.insertFaqs);

router.route("/:id")
.put(faqsController.updateFaqs)
.delete(faqsController.deleteFaqs);

export default router;