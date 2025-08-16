const SubCategory = require("../models/subCategoryModel");
const factory = require("./handlersFactory");

// Nested routes => /api/v1/categories/:categoryId/subcategories
// nested route in get status
exports.createFilterObj = (req, res, next) => {
  const filterObj = {};
  if (req.params.categoryId) filterObj.category = req.params.categoryId;
  req.filterObj = filterObj;
  next();
};

// nested route in create (post) status
exports.setCategoryIdToBody = (req, res, next) => {
  if (!req.body.category) {
    req.body.category = req.params.categoryId;
  }
  next();
};

/**
 * @desc    Get all subCategories
 * @route   GET /api/v1/subcategories
 * @access  Public
 */
exports.getSubCategories = factory.getAll(SubCategory);

/**
 * @desc    Get specific category
 * @route   GET /api/v1/categories/:id
 * @access  Public
 */
exports.getSubCategory = factory.getOne(SubCategory);

/**
 * @desc    Create a category
 * @route   POST /api/v1/categories
 * @access  Private
 */

exports.createSubCategory = factory.createOne(SubCategory);

/**
 * @desc    Update a subcategory
 * @route   PUT /api/v1/subcategory/:id
 * @access  Private
 */
exports.updateSubCategory = factory.updateOne(SubCategory);

/**
 * @desc    Delete a category
 * @route   DELETE /api/v1/categories/:id
 * @access  Private
 */
exports.deleteSubCategory = factory.deleteOne(SubCategory);


