const express = require("express");

const {
  getSubCategories,
  getSubCategory,
  createSubCategory,
  updateSubCatergory,
  deleteSubCategory,
  setCategoryIdToBody,
  createFilterObj,
} = require("../controllers/subCategoryController");
const {
  createSubCategoryValidator,
  getSubCategoryValidator,
  updateSubCategoryValidator,
  deleteSubCategoryValidator,
} = require("../utils/validators/subCategoryValidator");

// mergeParams allow us to access the params from other routes
// ex: /api/v1/categories/:categoryId/subcategories
const router = express.Router({ mergeParams: true });

router
  .route("/")
  .get(createFilterObj, getSubCategories)
  .post(setCategoryIdToBody, createSubCategoryValidator, createSubCategory);

router
  .route("/:id")
  .get(getSubCategoryValidator, getSubCategory)
  .put(updateSubCategoryValidator, updateSubCatergory)
  .delete(deleteSubCategoryValidator, deleteSubCategory);

module.exports = router;
