import express from "express";
import Product from "../models/Product.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.post("/", isAuthenticated, async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

export default router;
