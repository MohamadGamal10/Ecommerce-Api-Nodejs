const path = require("path");

const Product = require("../models/productModel");
const factory = require("./handlersFactory");

const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const { uploadMixOfImages } = require("../middlewares/uploadImageMiddleware");

// const multerStorage = multer.memoryStorage();
// const multerFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith("image")) {
//     cb(null, true);
//   } else {
//     cb(new ApiError("Not an image! Please upload only images", 400), false);
//   }
// };
// const upload = multer({ storage: multerStorage, fileFilter: multerFilter });
// exports.uploadProductImages = upload.fields([
//   { name: "imageCover", maxCount: 1 },
//   { name: "images", maxCount: 5 },
// ]);

exports.uploadProductImages = uploadMixOfImages([
  { name: "imageCover", maxCount: 1 },
  { name: "images", maxCount: 5 },
]);

exports.resizeProductImages = asyncHandler(async (req, res, next) => {
//   console.log(req.files);
  // Image processing for imageCover
  if (req.files.imageCover) {
    const imageCoverFileName = `product-${uuidv4()}-${Date.now()}-cover.jpeg`;
    await sharp(req.files.imageCover[0].buffer)
      .resize(2000, 1333)
      .toFormat("jpeg")
      .jpeg({
        quality: 95,
      })
      .toFile(
        path.join(__dirname, `../uploads/products/${imageCoverFileName}`)
      );

    // save the filename to our Database
    req.body.imageCover = imageCoverFileName;
  }

  if (req.files.images) {
    req.body.images = [];
    await Promise.all(
      req.files.images.map(async (img, index) => {
        const imageName = `product-${uuidv4()}-${Date.now()}-${index + 1}.jpeg`;
        await sharp(img.buffer)
          .resize(2000, 1333)
          .toFormat("jpeg")
          .jpeg({
            quality: 95,
          })
          .toFile(path.join(__dirname, `../uploads/products/${imageName}`));

        // save the filename to our Database
        req.body.images.push(imageName);
      })
    );

    // console.log(req.body.imageCover);
    // console.log(req.body.images);
  }
  next();
});

/**
 * @desc    Get all products
 * @route   GET /api/v1/products
 * @access  Public
 */
exports.getProducts = factory.getAll(Product, "Products");

/**
 * @desc    Get specific product
 * @route   GET /api/v1/products/:id
 * @access  Public
 */
exports.getProduct = factory.getOne(Product);

/**
 * @desc    Create a product
 * @route   POST /api/v1/products
 * @access  Private
 */
exports.createProduct = factory.createOne(Product);

/**
 * @desc    Update a product
 * @route   PUT /api/v1/products/:id
 * @access  Private
 */
exports.updateProduct = factory.updateOne(Product);

/**
 * @desc    Delete a product
 * @route   DELETE /api/v1/products/:id
 * @access  Private
 */
exports.deleteProduct = factory.deleteOne(Product);
