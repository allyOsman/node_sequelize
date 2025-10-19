const Product = require("../models/product");

exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.findAll({ order: [["createdAt", "DESC"]] });

    if (!products || products.length === 0) {
      return res.status(200).json({ message: "No products found" });
    }

    res.status(200).json({
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);

    if (!product) {
      return res.status(404).json({ message: "product not created." });
    }

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ message: "product not found." });
    }

    const updatedProduct = await product.update(req.body);

    res
      .status(200)
      .json({ message: "product updated successfully.", data: updatedProduct });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ message: "product not found." });
    }

    await product.destroy();

    res.status(200).json({
      message: "product deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
