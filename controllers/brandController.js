const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/apiError");

const Brand = require("../models/brandModel");

/**
 * @desc    Get all Brands
 * @route   GET /api/v1/brands
 * @access  Public
 */
exports.getBrands = asyncHandler(async (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 5;
  const brands = await Brand.find()
    .skip((page - 1) * limit)
    .limit(limit);
  res.status(200).json({
    results: brands.length,
    page,
    data: brands,
  });
});

/**
 * @desc    Get specific Brand
 * @route   GET /api/v1/brands/:id
 * @access  Public
 */
exports.getBrand = asyncHandler(async (req, res, next) => {
  const brand = await Brand.findById(req.params.id);
  if (!brand) {
    return next(new ApiError(`Brand not found for id: ${req.params.id}`, 404));
  }
  res.status(200).json({
    data: brand,
  });
});

/**
 * @desc    Create a brand
 * @route   POST /api/v1/brands
 * @access  Private
 */
exports.createBrand = asyncHandler(async (req, res) => {
  const {name} = req.body;

  const brand = await Brand.create({
    name,
    slug: slugify(name),
  });
  res.status(201).json({
    status: "success",
    data: {
      brand,
    },
  });
});

/**
 * @desc    Update a brand
 * @route   PUT /api/v1/brands/:id
 * @access  Private
 */
exports.updateBrand = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;
  const brand = await Brand.findByIdAndUpdate(
    id,
    {
      $set: {
        name,
        slug: slugify(name),
      },
    },
    {
      new: true,
    }
  );
  if (!brand) {
    return next(new ApiError(`brand not found for id: ${req.params.id}`, 404));
  }
  res.status(200).json({
    status: "success",
    data: brand,
  });
});

/**
 * @desc    Delete a brand
 * @route   DELETE /api/v1/brands/:id
 * @access  Private
 */
exports.deleteBrand = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const brand = await Brand.findByIdAndDelete(id);
  if (!brand) {
    return next(new ApiError(`brand not found for id: ${req.params.id}`, 404));
  }
  res.status(200).json({
    message: "brand deleted successfully",
  });
});
