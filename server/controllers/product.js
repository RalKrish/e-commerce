import Category from "../models/Category_model.js";
import Product from "../models/Product_model.js";

// Create product
export const createProduct = async (req, res) => {
  try {
    console.log("createProduct");
    const { name, description, price, category } = req.body;
    const product = await Product.create({
      name,
      description,
      price,
      category,
    });
    const categoryName = await Category.findById(category).select("name");
    res.status(201).json({
      message: "Product created successfully",
      product,
      category: categoryName,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category");
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;

    // Update the product
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, price, category, stock },
      { new: true, runValidators: true }
    ).populate("category", "name"); // <-- populate category

    if (!product) return res.status(404).json({ error: "Product not found" });

    res.status(200).json({ product }); // send product with category object
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Dynamic Pricing Example
// Adjust price based on user's visit count (sent from frontend as 'visitCount')
export const adjustPrice = async (req, res) => {
  try {
    const { visitCount } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    let newPrice = product.price;

    if (visitCount > 5) newPrice = product.price * 1.1; // increase 10%
    else if (visitCount === 1) newPrice = product.price * 0.95; // discount 5%

    product.price = newPrice.toFixed(2);
    await product.save();

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
