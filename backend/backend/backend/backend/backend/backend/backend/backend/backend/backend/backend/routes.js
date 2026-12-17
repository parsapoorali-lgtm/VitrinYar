
const express = require("express");

const router = express.Router();

router.get("/status", (req, res) => {
  res.json({
    success: true,
    service: "VitrinYar API",
    message: "API is ready"
  });
});

router.get("/products", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Product API is not implemented yet"
  });
});

router.get("/orders", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Order API is not implemented yet"
  });
});

module.exports = router;
