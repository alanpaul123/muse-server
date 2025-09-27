const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  //   -------------
  wishlistItem: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
      productItem: { type: Object },
    },
  ],
});
const wishlist = mongoose.model("wishlist", wishlistSchema);
module.exports = wishlist;
