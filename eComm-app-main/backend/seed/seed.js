const { seedBrand } = require("./Brand");
const { seedCategory } = require("./Category");
const { seedProduct } = require("./Product");
const { seedUser } = require("./User");
const { seedAddress } = require("./Address");
const { seedWishlist } = require("./Wishlist");
const { seedCart } = require("./Cart");
const { seedReview } = require("./Review");
const { seedOrder } = require("./Order");
const { connectToDB } = require("../database/db");

// Import the actual models
const Brand = require("../models/Brand"); // Adjust path as needed
const Category = require("../models/Category");
const Product = require("../models/Product");
const User = require("../models/User");
const Address = require("../models/Address");
const Wishlist = require("../models/Wishlist");
const Cart = require("../models/Cart");
const Review = require("../models/Review");
const Order = require("../models/Order");

const seedData = async () => {
  try {
    await connectToDB();

    // Use the actual model names for deletion
    await Brand.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});
    await Address.deleteMany({});
    await Wishlist.deleteMany({});
    await Cart.deleteMany({});
    await Review.deleteMany({});
    await Order.deleteMany({});

    console.log("Deleted all data");
    console.log("Seed [started] please wait..");

    // Use the seed functions
    await seedBrand();
    await seedCategory();
    await seedProduct();
    await seedUser();
    await seedAddress();
    await seedWishlist();
    await seedCart();
    await seedReview();
    await seedOrder();

    console.log("Seed completed..");
  } catch (error) {
    console.log(error);
  }
};

seedData();
