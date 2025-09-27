const Product = require("../model/productModel");

// Add Product Controller
exports.addProductController = async (req, res) => {
  const { name, brand, price, countInStock, description, colors, rating } =
    req.body;
  const existingProduct = await Product.findOne({ name });
  const userId = req.payload;
  const productImg = req.file?.path;
  try {
    if (existingProduct) {
      res.status(404).json("Product aldready exists..Add another one...");
    } else {
      const newProduct = new Product({
        name,
        brand,
        price,
        countInStock,
        description,
        colors,
        rating,
        productImg,
        userId,
      });
      await newProduct.save();
      res.status(200).json(newProduct);
    }
  } catch (error) {
    res.status(500).json(error);
  }
};

// Edit Controller
exports.editProductController = async (req, res) => {
  try {
    const proId = req.params.id;

    const { name, brand, price, countInStock, description, colors, rating } =
      req.body;
    const productImg = req.file?.path;
    const productData = {};
    if (name) productData.name = name;
    if (brand) productData.brand = brand;
    if (price) productData.price = price;
    if (countInStock) productData.countInStock = countInStock;
    if (description) productData.description = description;
    if (colors) productData.colors = colors;
    if (rating) productData.rating = rating;
    if (productImg) productData.productImg = productImg;

    const updatedProduct = await Product.findByIdAndUpdate(
      proId,
      {
        $set: productData,
      },
      { new: true }
    );

    if (!updatedProduct) return res.status(404).json("Invalid Product ");
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all Products Controller
exports.getAllProducts = async (req, res) => {
  try {
    const allProduct = await Product.find({});
    res.status(200).json(allProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get Individual Detail
exports.getProductController = async (req, res) => {
  const { id } = req.params;
  try {
    const data = await Product.find({ _id: id });
    res.status(200).json(data);
  } catch (error) {
    res.status(200).json(error);
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  const prodId = req.params.id;
  try {
    // Delete product
    const product = await Product.findByIdAndDelete({ _id: prodId });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json(error.message);
  }
};
