const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/apiError");

const Product = require("../models/productModel");

/**
 * @desc    Get all products
 * @route   GET /api/v1/products
 * @access  Public
 */
exports.getProducts = asyncHandler(async (req, res) => {
  // 1. FILTERING
  const queryStringObj = { ...req.query };
  const excludeFields = ["page", "sort", "limit", "fields", "keyword"];
  excludeFields.forEach((el) => delete queryStringObj[el]);

  // apply filtering using $gte, $gt, $lte, $lt
  let queryStr = JSON.stringify(queryStringObj);
  queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

  // 2. PAGINATION
  const page = req.query.page || 1;
  const limit = req.query.limit || 50;

  // Build query
  let mongooseQuery = Product.find(
    //   {
    //   price: req.query.price,
    //   ratingsAverage: req.query.ratingsAverage,
    // }
    JSON.parse(queryStr)
  )
    // .where("price").equals(req.query.price)
    // .where("ratingsAverage").equals(req.query.ratingsAverage)
    .skip((page - 1) * limit)
    .limit(limit)
    .populate({
      path: "category",
      select: "name -_id",
    });

  // 3. SORTING
  if (req.query.sort) {
    const sortBy = req.query.sort.split(",").join(" ");
    console.log(sortBy);
    mongooseQuery = mongooseQuery.sort(sortBy);
  } else {
    mongooseQuery = mongooseQuery.sort("-createdAt");
  }

  // 4. Fields Limiting
  if (req.query.fields) {
    const fields = req.query.fields.split(",").join(" ");
    mongooseQuery = mongooseQuery.select(fields);
  }else{
    mongooseQuery = mongooseQuery.select("-__v");
  }

  // 5. Keyword search
  if (req.query.keyword) {
    mongooseQuery = mongooseQuery.find({
      $or: [
        { title: { $regex: req.query.keyword, $options: "i" } },
        { description: { $regex: req.query.keyword, $options: "i" } },
      ],
    });
  }

  // Execute query
  const products = await mongooseQuery;

  res.status(200).json({
    results: products.length,
    page,
    data: products,
  });
});

/**
 * @desc    Get specific product
 * @route   GET /api/v1/products/:id
 * @access  Public
 */
exports.getProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id).populate({
    path: "category",
    select: "name -_id",
  });
  if (!product) {
    return next(
      new ApiError(`product not found for id: ${req.params.id}`, 404)
    );
  }
  res.status(200).json({
    data: product,
  });
});

/**
 * @desc    Create a product
 * @route   POST /api/v1/products
 * @access  Private
 */
exports.createProduct = asyncHandler(async (req, res) => {
  req.body.slug = slugify(req.body.title);
  const product = await Product.create(req.body);
  res.status(201).json({
    status: "success",
    data: {
      product,
    },
  });
});

/**
 * @desc    Update a product
 * @route   PUT /api/v1/products/:id
 * @access  Private
 */
exports.updateProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  if (req.body.title) {
    req.body.slug = slugify(req.body.title);
  }

  const product = await Product.findByIdAndUpdate(
    id,
    {
      $set: req.body,
    },
    {
      new: true,
    }
  );
  if (!product) {
    return next(
      new ApiError(`product not found for id: ${req.params.id}`, 404)
    );
  }
  res.status(200).json({
    status: "success",
    data: product,
  });
});

/**
 * @desc    Delete a product
 * @route   DELETE /api/v1/products/:id
 * @access  Private
 */
exports.deleteProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    return next(
      new ApiError(`product not found for id: ${req.params.id}`, 404)
    );
  }
  res.status(200).json({
    message: "product deleted successfully",
  });
});
