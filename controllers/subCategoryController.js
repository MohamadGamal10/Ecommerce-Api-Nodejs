const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/apiError");

const SubCategory = require("../models/subCategoryModel");
const ApiFeatures = require("../utils/apiFeatures");

/**
 * @desc    Get all subCategories
 * @route   GET /api/v1/subcategories
 * @access  Public
 */

exports.createFilterObj = (req, res, next) => {
  const filterObj = {};
  if (req.params.categoryId) filterObj.category = req.params.categoryId;
  req.filterObj = filterObj;
  next();
};

exports.getSubCategories = asyncHandler(async (req, res) => {
  //   const page = req.query.page || 1;
  //   const limit = req.query.limit || 5;

  //   // console.log(req.params.categoryId)

  // //   let objectFilter = {};
  // //   if (req.params.categoryId) {
  // //     objectFilter = {
  // //       category: req.params.categoryId,
  // //     };
  // //   }

  //   const subCategories = await SubCategory.find(req.body.filterObj)
  //     .skip((page - 1) * limit)
  //     .limit(limit);
  //   // .populate({
  //   //   path: "category",
  //   //   select: "name -_id",
  //   // });

  // Build query
  const decumentsCount = await SubCategory.countDocuments();
  const apiFeatures = new ApiFeatures(SubCategory.find(), req.query)
    .paginate(decumentsCount)
    .filter()
    .search()
    .limitFields()
    .sort();

  // Execute query
  const { mongooseQuery, paginationResult } = apiFeatures;
  const subCategories = await mongooseQuery;

  res.status(200).json({
    results: subCategories.length,
    paginationResult,
    data: subCategories,
  });
});

/**
 * @desc    Get specific category
 * @route   GET /api/v1/categories/:id
 * @access  Public
 */
exports.getSubCategory = asyncHandler(async (req, res, next) => {
  const subCategory = await SubCategory.findById(req.params.id);
  //   .populate({
  //     path: "category",
  //     select: "name -_id",
  //   });
  if (!subCategory) {
    return next(
      new ApiError(`SubCategory not found for id: ${req.params.id}`, 404)
    );
  }
  res.status(200).json({
    data: subCategory,
  });
});

/**
 * @desc    Create a category
 * @route   POST /api/v1/categories
 * @access  Private
 */

exports.setCategoryIdToBody = (req, res, next) => {
  if (!req.body.category) {
    req.body.category = req.params.categoryId;
  }
  next();
};

exports.createSubCategory = asyncHandler(async (req, res) => {
  //   if (!req.body.category) {
  //     req.body.category = req.params.categoryId;
  //   }

  const { name, category } = req.body;

  const subCategory = await SubCategory.create({
    name,
    slug: slugify(name),
    category,
  });

  res.status(201).json({
    data: subCategory,
  });
});

/**
 * @desc    Update a subcategory
 * @route   PUT /api/v1/subcategory/:id
 * @access  Private
 */
exports.updateSubCatergory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name, category } = req.body;
  const subCategory = await SubCategory.findByIdAndUpdate(
    id,
    {
      $set: {
        name,
        category,
        slug: slugify(name),
      },
    },
    {
      new: true,
    }
  );
  if (!subCategory) {
    return next(
      new ApiError(`subCategory not found for id: ${req.params.id}`, 404)
    );
  }
  res.status(200).json({
    status: "success",
    data: subCategory,
  });
});

/**
 * @desc    Delete a category
 * @route   DELETE /api/v1/categories/:id
 * @access  Private
 */
exports.deleteSubCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const subCategory = await SubCategory.findByIdAndDelete(id);
  if (!subCategory) {
    return next(
      new ApiError(`subCategory not found for id: ${req.params.id}`, 404)
    );
  }
  res.status(200).json({
    message: "Category deleted successfully",
  });
});

// Nested routes
/**
 * @desc    Get all subCategories
 * @route   GET /api/v1/categories/:categoryId/subcategories
 * @access  Public
 */
