import Product from '../models/Product.js';
// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const pageSize = 12;
    const page = Number(req.query.page) || 1;
    const keyword = req.query.keyword ? {
      name: {
        $regex: req.query.keyword,
        $options: 'i'
      }
    } : {};
    const category = req.query.category ? {
      category: req.query.category
    } : {};
    const priceMin = req.query.priceMin ? {
      price: {
        $gte: Number(req.query.priceMin)
      }
    } : {};
    const priceMax = req.query.priceMax ? {
      price: {
        $lte: Number(req.query.priceMax)
      }
    } : {};
    const featured = req.query.featured === 'true' ? {
      isFeatured: true
    } : {};
    const newProducts = req.query.new === 'true' ? {
      isNew: true
    } : {};
    // Combine all filters
    const filters = {
      ...keyword,
      ...category,
      ...priceMin,
      ...priceMax,
      ...featured,
      ...newProducts
    };
    const count = await Product.countDocuments(filters);
    const products = await Product.find(filters).limit(pageSize).skip(pageSize * (page - 1)).sort(req.query.sortBy ? {
      [req.query.sortBy]: req.query.order === 'desc' ? -1 : 1
    } : {
      createdAt: -1
    });
    res.json({
      products,
      page,
      pages: Math.ceil(count / pageSize),
      total: count
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    let product;
    // Check if the id is a valid ObjectId
    if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(req.params.id);
    }
    // If not found or not a valid ObjectId, try finding by name (slug format)
    if (!product) {
      const slugName = req.params.id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      product = await Product.findOne({ name: { $regex: new RegExp(slugName, 'i') } });
    }
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({
        message: 'Product not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    const {
      name,
      price,
      description,
      images,
      category,
      countInStock,
      isNew,
      isFeatured,
      ingredients,
      howToUse
    } = req.body;
    const product = new Product({
      name,
      price,
      description,
      images: images || [],
      category,
      countInStock,
      isNew,
      isFeatured,
      ingredients,
      howToUse
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const {
      name,
      price,
      description,
      images,
      category,
      countInStock,
      isNew,
      isFeatured,
      ingredients,
      howToUse
    } = req.body;
    const product = await Product.findById(req.params.id);
    if (product) {
      product.name = name || product.name;
      product.price = price || product.price;
      product.description = description || product.description;
      product.images = images || product.images;
      product.category = category || product.category;
      product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
      product.isNew = isNew !== undefined ? isNew : product.isNew;
      product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;
      product.ingredients = ingredients || product.ingredients;
      product.howToUse = howToUse || product.howToUse;
      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({
        message: 'Product not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await product.remove();
      res.json({
        message: 'Product removed'
      });
    } else {
      res.status(404).json({
        message: 'Product not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = async (req, res) => {
  try {
    const {
      rating,
      comment
    } = req.body;
    const product = await Product.findById(req.params.id);
    if (product) {
      const alreadyReviewed = product.reviews.find(r => r.user.toString() === req.user._id.toString());
      if (alreadyReviewed) {
        return res.status(400).json({
          message: 'Product already reviewed'
        });
      }
      const review = {
        name: req.user.name,
        rating: Number(rating),
        comment,
        user: req.user._id
      };
      product.reviews.push(review);
      product.numReviews = product.reviews.length;
      product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;
      await product.save();
      res.status(201).json({
        message: 'Review added'
      });
    } else {
      res.status(404).json({
        message: 'Product not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Get top rated products
// @route   GET /api/products/top
// @access  Public
const getTopProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({
      rating: -1
    }).limit(5);
    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Get products by category
// @route   GET /api/products/category/:category
// @access  Public
const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
export default {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getTopProducts,
  getProductsByCategory
};
