const mongoose = require("mongoose");

const productModel = new mongoose.Schema( 
  {
    name: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    countInStock: {
      type: Number,
      required: true,
      default: 0,
    },
    description: {
      type: String,
      required: true,
    },
    colors: {
      type: [String],
      required: true,
    },
    rating: {
      type: Number,
      required: true,
    },
    productImg: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productModel);
module.exports = Product;