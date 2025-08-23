const path = require("path");
const multer = require("multer");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler");

const Category = require("../models/categoryModel");
const factory = require("./handlersFactory");
const ApiError = require("../utils/apiError");

// // 1- Disk Storage => save as a file on disk
// const multerStorage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.join(__dirname, "../uploads/categories"));
//   },
//   //   filename: function (req, file, cb) {
//   //     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
//   //     cb(null, file.fieldname + '-' + uniqueSuffix)
//   //   }
//   filename: function (req, file, cb) {
//     // unique file name such as => category-${id}-Date.now().jpeg
//     const ext = file.mimetype.split("/")[1];
//     const fileName = `category-${uuidv4()}-${Date.now()}.${ext}`;
//     cb(null, fileName);
//   },
// });

// const multerFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith("image")) {
//     cb(null, true);
//   } else {
//     cb(new ApiError("Not an image! Please upload only images", 400), false);
//   }
// };

// const upload = multer({ storage: multerStorage, fileFilter: multerFilter });

// 2- Memory Storage => save as a buffer on memory
const multerStorage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new ApiError("Not an image! Please upload only images", 400), false);
  }
};

const upload = multer({ storage: multerStorage, fileFilter: multerFilter });
exports.uploadCategoryImage = upload.single("image");

exports.resizeImage = asyncHandler((req, res, next) => {
  const fileName = `category-${uuidv4()}-${Date.now()}.jpeg`;
  sharp(req.file.buffer)
    .resize(600, 600)
    .toFormat("jpeg")
    .jpeg({
      quality: 90,
    })
    .toFile(path.join(__dirname, `../uploads/categories/${fileName}`));

  // save the filename to our Database
  req.body.image = fileName;
  next();
});

/**
 * @desc    Get all categories
 * @route   GET /api/v1/categories
 * @access  Public
 */
exports.getCategories = factory.getAll(Category);

/**
 * @desc    Get specific category
 * @route   GET /api/v1/categories/:id
 * @access  Public
 */
exports.getCategory = factory.getOne(Category);

/**
 * @desc    Create a category
 * @route   POST /api/v1/categories
 * @access  Private
 */
exports.createCategory = factory.createOne(Category);

/**
 * @desc    Update a category
 * @route   PUT /api/v1/categories/:id
 * @access  Private
 */
exports.updateCategory = factory.updateOne(Category);

/**
 * @desc    Delete a category
 * @route   DELETE /api/v1/categories/:id
 * @access  Private
 */
exports.deleteCategory = factory.deleteOne(Category);
