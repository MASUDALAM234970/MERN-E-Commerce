const addToCartModel = require("../models/cartProduct");

const addToCartViewProduct = async (req, res) => {
  try {
    const currentUser = req.userId;

    // Populate 'productId' to get full product details
    const allProduct = await addToCartModel
      .find({
        userId: currentUser,
      })
      .populate("productId"); // Ensure this is correctly referencing the Product model

    res.json({
      data: allProduct,
      success: true,
      error: false,
    });
  } catch (err) {
    res.json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
};

module.exports = addToCartViewProduct;
