const path = require("path");

const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");

const Brand = require("../models/brandModel");
const factory = require("./handlersFactory");
const { uploadSingleImage } = require("../middlewares/uploadImageMiddleware");

// upload single image
exports.uploadBrandImage = uploadSingleImage("image");

// resize image (image processing)
exports.resizeImage = asyncHandler(async (req, res, next) => {
  const fileName = `brand-${uuidv4()}-${Date.now()}.jpeg`;
  await sharp(req.file.buffer)
    .resize(600, 600)
    .toFormat("jpeg")
    .jpeg({
      quality: 90,
    })
    .toFile(path.join(__dirname, `../uploads/brands/${fileName}`));

  // save the filename to our Database
  req.body.image = fileName;
  next();
});

/**
 * @desc    Get all Brands
 * @route   GET /api/v1/brands
 * @access  Public
 */
exports.getBrands = factory.getAll(Brand);

/**
 * @desc    Get specific Brand
 * @route   GET /api/v1/brands/:id
 * @access  Public
 */
exports.getBrand = factory.getOne(Brand);

/**
 * @desc    Create a brand
 * @route   POST /api/v1/brands
 * @access  Private
 */
exports.createBrand = factory.createOne(Brand);

/**
 * @desc    Update a brand
 * @route   PUT /api/v1/brands/:id
 * @access  Private
 */
exports.updateBrand = factory.updateOne(Brand);

/**
 * @desc    Delete a brand
 * @route   DELETE /api/v1/brands/:id
 * @access  Private
 */
exports.deleteBrand = factory.deleteOne(Brand);
