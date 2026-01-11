const Payment = require("../models/Payments");

exports.getByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const payments = await Payment.find({ user: userId }).select("-cvv");
    res.status(200).json(payments);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error getting payment methods" });
  }
};

exports.create = async (req, res) => {
  try {
    const payment = new Payment(req.body);
    const savedPayment = await payment.save();
    // Remove sensitive data before sending response
    const paymentResponse = savedPayment.toObject();
    delete paymentResponse.cvv;
    res.status(201).json(paymentResponse);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error creating payment method" });
  }
};

exports.updateById = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPayment = await Payment.findByIdAndUpdate(id, req.body, {
      new: true,
    }).select("-cvv");
    if (!updatedPayment) {
      return res.status(404).json({ message: "Payment method not found" });
    }
    res.status(200).json(updatedPayment);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error updating payment method" });
  }
};

exports.deleteById = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPayment = await Payment.findByIdAndDelete(id);
    if (!deletedPayment) {
      return res.status(404).json({ message: "Payment method not found" });
    }
    res.status(200).json({ message: "Payment method deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error deleting payment method" });
  }
};
