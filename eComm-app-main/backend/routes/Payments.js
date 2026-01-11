const express = require("express");
const paymentController = require("../controllers/Payments");
const router = express.Router();

router
  .get("/user/:userId", paymentController.getByUserId)
  .post("/", paymentController.create)
  .patch("/:id", paymentController.updateById)
  .delete("/:id", paymentController.deleteById);

module.exports = router;
