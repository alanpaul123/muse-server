const wishlist = require("../model/wishlistModel");
const Product = require("../model/productModel");

// add to wishList...

exports.addToWishList = async (req, res) => {
  const userId = req.payload;
  const { productId } = req.body;

  const newProduct = await Product.findById(productId);
  if (!newProduct) {
    return res.status(404).json({ message: "Product not Found" });
  }

  try {
    const userWishlist = await wishlist.findOne({ user: userId });
    if (!userWishlist) {
      const newWishList = new wishlist({
        user: userId,
        wishlistItem: [
          { product: productId, productItem: newProduct.toObject() },
        ],
      });
      await newWishList.save();
      return res.status(200).json(newWishList);
    } else {
      const itemIndex = userWishlist.wishlistItem.findIndex(
        (item) => item.product.toString() == productId
      );
      if (itemIndex == -1) {
        userWishlist.wishlistItem.push({
          product: productId,
          productItem: newProduct,
        });
      }
    }
    await userWishlist.save();
    res.status(200).json(userWishlist);
  } catch (error) {
    res.status(500).json(error);
  }
};
exports.removeProductWishlist = async (req, res) => {
  const userId = req.payload;
  const { productId } = req.body;
  try {
    // ---------
    const userWishList = await wishlist.findOne({ user: userId });
    if (!userWishList) {
      return res.status(404).json("Please login to add to wishlist");
    }
    const newWishList = userWishList.wishlistItem.filter(
      (item) => item.product.toString() !== productId
    );
    if (newWishList.length == userWishList.wishlistItem.length) {
      return res
        .status(404)
        .json("The added product has not been added tko the wishlist ");
    }
    userWishList.wishlistItem = newWishList;
    await userWishList.save();
    res.status(200).json(userWishList);
  } catch (error) {
    res.status(500).json(error);
  }
};
exports.emptyWishList = async (req, res) => {
  try {
    const userId = req.payload;

    const userWishList = await wishlist.findOne({ user: userId });
    if (!userWishList) {
      return res.status(404).json("user doesn't have a wishlist to be emptied");
    }
    const id = userWishList._id;
    await wishlist.findByIdAndDelete(id);

    res.status(200).json(userWishList);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.checkItemWishlist = async (req, res) => {
  try {
    const userId = req.payload;
    const { productId } = req.body;
    const userWishlist = await wishlist.findOne({ user: userId });
    if (userWishlist) {
      let val = userWishlist.wishlistItem.find(
        (item) => item.product == productId
      );
      res.status(200).json(val ? true : false);
    }
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getWishlistItem = async (req, res) => {
  const userId = req.payload;
  try {
    const result = await wishlist.findOne({ user: userId });
    if (!result) {
      res.status(404).json("Item Not in wishlist");
    }
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};
