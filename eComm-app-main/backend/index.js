require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const nodemailer = require("nodemailer");

const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/Auth");
const productRoutes = require("./routes/Product");
const orderRoutes = require("./routes/Order");
const cartRoutes = require("./routes/Cart");
const brandRoutes = require("./routes/Brand");
const categoryRoutes = require("./routes/Category");
const userRoutes = require("./routes/User");
const addressRoutes = require("./routes/Address");
const reviewRoutes = require("./routes/Review");
const wishlistRoutes = require("./routes/Wishlist");
const { connectToDB } = require("./database/db");

// server init
const server = express();

// database connection
connectToDB();

// middlewares
const allowedOrigins = [
  "https://e-comm-app-517g.vercel.app",
  "https://e-comm-app-six.vercel.app",
  "https://paltech-e-commerce.netlify.app",
  "http://localhost:3000",
  "http://localhost:3001",
];

server.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps or curl)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg = `The CORS policy for this site does not allow access from the specified Origin.`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

server.use(express.json());
server.use(cookieParser());
server.use(morgan("tiny"));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});

server.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  try {
    // Send confirmation email
    await transporter.sendMail({
      from: `"PAL eCommerce" <${process.env.EMAIL}>`,
      to: email,
      subject: "You're on our waiting list!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h1 style="color: #4a4a4a;">Welcome to PAL eCommerce!</h1>
          <p style="font-size: 16px; color: #333;">
            Thank you for subscribing to our waiting list. We'll notify you as soon as we launch our exclusive offers.
          </p>
          <p style="font-size: 16px; color: #333;">
            As a thank you, here's your 10% off coupon code for your first order: <strong>WELCOME10</strong>
          </p>
          <div style="margin-top: 30px; padding: 15px; background-color: #f8f8f8; border-radius: 5px;">
            <p style="margin: 0; font-size: 14px; color: #666;">
              If you didn't request this subscription, please ignore this email.
            </p>
          </div>
          <p style="margin-top: 30px; font-size: 14px; color: #999;">
            © ${new Date().getFullYear()} PAL eCommerce. All rights reserved.
          </p>
        </div>
      `,
    });

    res.status(200).json({
      message: "Subscription successful! Check your email for confirmation.",
    });
  } catch (error) {
    console.error("Error sending email:", error);
    res
      .status(500)
      .json({ error: "Failed to subscribe. Please try again later." });
  }
});

// routeMiddleware
server.use("/auth", authRoutes);
server.use("/users", userRoutes);
server.use("/products", productRoutes);
server.use("/orders", orderRoutes);
server.use("/cart", cartRoutes);
server.use("/brands", brandRoutes);
server.use("/categories", categoryRoutes);
server.use("/address", addressRoutes);
server.use("/reviews", reviewRoutes);
server.use("/wishlist", wishlistRoutes);

server.get("/", (req, res) => {
  res.status(200).json({ message: "running" });
});

server.listen(8000, () => {
  console.log("server [STARTED] ~ http://localhost:8000");
});
