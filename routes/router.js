const express = require("express");
const router = new express.Router();
const userController = require("../controllers/userController.js");
const productController = require("../controllers/productController");
const cartController=require("../controllers/cartController")
const wishlistController=require("../controllers/wishlistController.js")
const jwtMiddleware = require("../middlewares/jwtMiddleware");
const uploadMiddleware=require("../middlewares/uploadMiddleware")

// Create upload instance for products folder
const upload = uploadMiddleware("products");
router.post("/register", userController.registerController);
router.post("/login", userController.loginController);
// Add Product Controller

router.post("/product/add", jwtMiddleware,upload.single("productImg"), productController.addProductController);
// Edit Product Controller
router.put("/product/:id",jwtMiddleware,upload.single("productImg"),productController.editProductController)
router.get("/product/all",jwtMiddleware,productController.getAllProducts)
//Get sinle Product Controller
router.get("/product/singleProduct/:id",jwtMiddleware,productController.getProductController)
// Delete Id 
router.delete("/product/delete/:id",jwtMiddleware,productController.deleteProduct)
//------------------------------------------------------------------------------------------

// add to cart
router.post("/product/addCart",jwtMiddleware,cartController.addToCart)

// Decrease from cart
router.post("/product/decCart",jwtMiddleware,cartController.decreaseFromCart)

// Check Product From cart 
router.post("/product/checkCart",jwtMiddleware,cartController.checkProductInCart)

// Remove From cart 
router.post("/product/removeProduct",jwtMiddleware,cartController.removeProductCart)

// Empty cart
router.delete("/product/emptyCart",jwtMiddleware,cartController.emptyUserCart)
// Get all cart
router.get("/product/getAllCart",jwtMiddleware,cartController.getCartController)
////---------------------------------------------------------------------------------


// addToWishlist
router.post("/wishlist/add",jwtMiddleware,wishlistController.addToWishList)

// removeProductWishlist
router.delete("/wishlist/remove-product",jwtMiddleware,wishlistController.removeProductWishlist)

// Empty Wishlist
router.delete("/wishlist/empty",jwtMiddleware,wishlistController.emptyWishList)

// Check Item In Wishlist
router.post("/wishlist/itemInWishlist",jwtMiddleware,wishlistController.checkItemWishlist)

// Get all the items In wihslit

router.get("/wishlist/getItem",jwtMiddleware,wishlistController.getWishlistItem)



module.exports = router;
