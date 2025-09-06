const {productsData} = require('../models/products');
const {tokenData} = require('../models/tokens');

const getAllProducts = async(req, res) => {
    try {
        const products = await productsData.find();
        return res.json(products);
    } catch (error) {
        return res.status(500).json({message: "Server error"});
    }
};


const getProductById = async(req, res) => {
    try {
        const productId = req.params.id;
        if (!productId) {
            return res.status(400).json({message: "Product ID is required"});
        }
        
        const product = await productsData.findById(productId);
        if (!product) {
            return res.status(404).json({message: "Product not found"});
        }
        
        return res.json(product);
    } catch (error) {
        return res.status(500).json({message: "Server error"});
    }
};


const addProduct = async(req, res) => {
    try {
        const {name, description, price, category, username} = req.body;
        
        if (!name || !description || !price || !category || !username) {
            return res.status(400).json({message: "All fields are required"});
        }
        
  
        const checkToken = await tokenData.findOne({username: username});
        if (!checkToken) {
            return res.status(401).json({message: "You are not logged in"});
        }
        
        const newProduct = new productsData({
            name,
            description,
            price,
            category,
            createdBy: username
        });
        
        await newProduct.save();
        return res.status(201).json({message: "Product added successfully", product: newProduct});
    } catch (error) {
        return res.status(500).json({message: "Server error"});
    }
};

// Delete product
const deleteProduct = async(req, res) => {
    try {
        const {productId, username} = req.body;
        
        if (!productId || !username) {
            return res.status(400).json({message: "Product ID and username are required"});
        }
        
        const checkToken = await tokenData.findOne({username: username});
        if (!checkToken) {
            return res.status(401).json({message: "You are not logged in"});
        }
        
        const product = await productsData.findById(productId);
        if (!product) {
            return res.status(404).json({message: "Product not found"});
        }
        

        if (product.createdBy !== username) {
            return res.status(403).json({message: "You are not authorized to delete this product"});
        }
        
        await productsData.findByIdAndDelete(productId);
        return res.json({message: "Product deleted successfully"});
    } catch (error) {
        return res.status(500).json({message: "Server error"});
    }
};

const editProduct = async(req, res) => {
    try {
        const {productId, name, description, price, category, username} = req.body;
        
        if (!productId || !username) {
            return res.status(400).json({message: "Product ID and username are required"});
        }
        
   
        const checkToken = await tokenData.findOne({username: username});
        if (!checkToken) {
            return res.status(401).json({message: "You are not logged in"});
        }
        
        const product = await productsData.findById(productId);
        if (!product) {
            return res.status(404).json({message: "Product not found"});
        }
        

        if (product.createdBy !== username) {
            return res.status(403).json({message: "You are not authorized to edit this product"});
        }
        

        const updateData = {};
        if (name) updateData.name = name;
        if (description) updateData.description = description;
        if (price) updateData.price = price;
        if (category) updateData.category = category;
        
        const updatedProduct = await productsData.findByIdAndUpdate(
            productId,
            updateData,
            {new: true}
        );
        
        return res.json({message: "Product updated successfully", product: updatedProduct});
    } catch (error) {
        return res.status(500).json({message: "Server error"});
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    deleteProduct,
    editProduct
};