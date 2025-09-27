const Cart = require("../model/cartModel");
const Product = require("../model/productModel");

// /-----------------------AddTo cart----------------------------
exports.addToCart = async (req, res) => {
  // Add to cart
  try {
    const userId = req.payload;
    const { productId } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not Found " });
    }
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({
        user: userId,
        cartItem: [
          {
            product: productId,
            quantity: 1,
            productDetails: product.toObject(),
          },
        ],
      });
    } else {
      const itemIndex = cart.cartItem.findIndex(
        (item) => item.product.toString() == productId
      );
      if (itemIndex > -1) {
        // If item increase Number on
        cart.cartItem[itemIndex].quantity += 1;
        cart.cartItem[itemIndex].productDetails = product.toObject();
      } else {
        // Item Not found
        cart.cartItem.push({
          product: productId,
          quantity: 1,
          productDetails: product.toObject(),
        });
      }
    }
    const savedCart = await cart.save();
    res.status(200).json(savedCart);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
//-----------------------Product In cart--------------------
exports.checkProductInCart = async (req, res) => {
  try {
    const userId = req.payload;
    const { productId } = req.body;

    const userCart = await Cart.findOne({ user: userId });
    if (userCart) {
      let val = userCart.cartItem.find((item) => item.product == productId);

      // let resp = Object.keys(val).length == 0 ? "false" : val;
      res
        .status(200)
        .json(!val ? false : { check: true, quantity: val.quantity });
    }
  } catch (error) {
    res.status(500).json(error);
  }
};

// ------------------------- Decrease  quantity from cart -------------------
exports.decreaseFromCart = async (req, res) => {
  try {
    const userId = req.payload;
    const { productId } = req.body;

    // const cart
    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({ message: "Product Not Found" });
    }

    //   Product Item
    const itemIndex = cart.cartItem.findIndex(
      (item) => item.product.toString() == productId
    );
    if (itemIndex === -1) {
      return res.status(404).json({ message: "Product Not found" });
    }
    //   Decrease Cart
    cart.cartItem[itemIndex].quantity -= 1;
    if (cart.cartItem[itemIndex].quantity <= 0) {
      cart.cartItem.splice(itemIndex, 1);
    }
    const updatedCart = await cart.save();
    res.status(200).json(updatedCart);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// ---------------------------Remove  product from cart entirely-------------------------
exports.removeProductCart = async (req, res) => {
  try {
    const userId = req.payload;
    const { productId } = req.body;
    const userCart = await Cart.findOne({ user: userId });

    if (!userCart) {
      return res.status(404).json({ message: "Cart Not found" });
    }

    const newCart = userCart.cartItem.filter(
      (item) => item.product.toString() != productId
    );

    if (newCart.length == userCart.cartItem.length) {
      return res
        .status(404)
        .json({ message: "Product is not added to cart yet" });
    }

    userCart.cartItem = newCart;
    await userCart.save();
    res.status(200).json(userCart);
  } catch (error) {
    res.status(500).json(error);
  }
};

// /-------------------------Remove all the items of the user cart-----------------
exports.emptyUserCart = async (req, res) => {
  try {
    const userId = req.payload;
    const userCart = await Cart.findOne({ user: userId });
    if (!userCart) {
      return res.status(404).json({ message: "The user doesnt have a cart" });
    }
    const id = userCart._id;
    const emptiedCart = await Cart.findByIdAndDelete(id);
    res.status(200).json(emptiedCart);
  } catch (error) {
    res.status(500).json(error);
  }
};

// -------------------getAll Cart--------------------------------
exports.getCartController = async (req, res) => {
  const userId = req.payload;
  try {
    const allItems = await Cart.findOne({ user: userId });
    if (!allItems) {
      res.status(404).json("Sorry user u have not product");
    }
    res.status(200).json(allItems);
  } catch (error) {
    res.status(500).json(error);
  }
};
