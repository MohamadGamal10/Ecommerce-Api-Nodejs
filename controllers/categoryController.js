const slugify = require("slugify");
const Category = require("../models/categoryModel");
const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/apiError");

/**
 * @desc    Get all categories
 * @route   GET /api/v1/categories
 * @access  Public
 */
exports.getCategories = asyncHandler(async (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 5;
  const categories = await Category.find()
    .skip((page - 1) * limit)
    .limit(limit);
  res.status(200).json({
    results: categories.length,
    page,
    data: categories,
  });
});

/**
 * @desc    Get specific category
 * @route   GET /api/v1/categories/:id
 * @access  Public
 */
exports.getCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    // return res.status(404).json({
    //   message: "Category not found",
    // });
    return next(new ApiError(`Category not found for id: ${req.params.id}`, 404));
  }
  res.status(200).json({
    data: category,
  });
});

/**
 * @desc    Create a category
 * @route   POST /api/v1/categories
 * @access  Private
 */
exports.createCategory = asyncHandler(async (req, res) => {
  // to convert body to json use middleware express.json
  // const name = req.body.name;
  // console.log(req.body);

  // const newCategory = new Category({
  //   name,
  // });

  // newCategory
  //   .save()
  //   .then((category) => {
  //     res.status(201).json({
  //       status: "success",
  //       data: {
  //         category,
  //       },
  //     });
  //   })
  //   .catch((err) => {
  //     res.status(400).json({
  //       status: "fail",
  //       message: err,
  //     });
  //   });

  const name = req.body.name;

  const category = await Category.create({
    name,
    slug: slugify(name),
  });
  res.status(201).json({
    status: "success",
    data: {
      category,
    },
  });
});

/**
 * @desc    Update a category
 * @route   PUT /api/v1/categories/:id
 * @access  Private
 */
exports.updateCatergory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;
  const category = await Category.findByIdAndUpdate(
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
  if (!category) {
    // return res.status(404).json({
    //   message: "Category not found",
    // });
    return next(new ApiError(`Category not found for id: ${req.params.id}`, 404));
  }
  res.status(200).json({
    status: "success",
    data: category,
  });
});

/**
 * @desc    Delete a category
 * @route   DELETE /api/v1/categories/:id
 * @access  Private
 */
exports.deleteCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const category = await Category.findByIdAndDelete(id);
  if (!category) {
    // return res.status(404).json({
    //   message: "Category not found",
    // });
    return next(new ApiError(`Category not found for id: ${req.params.id}`, 404));
  }
  res.status(200).json({
    message: "Category deleted successfully",
  });
});
