const express = require("express");
// const { param, validationResult } = require("express-validator");

const {
  getCategories,
  createCategory,
  getCategory,
  updateCatergory,
  deleteCategory,
} = require("../controllers/categoryController");
const {
  getCategoryValidator,
  createCategoryValidator,
  updateCategoryValidator,
  deleteCategoryValidator,
} = require("../utils/validators/categoryValidator");
const subcategoriesRoute = require('./subCategoryRoute');

const router = express.Router();

router.use("/:categoryId/subcategories", subcategoriesRoute);

router
  .route("/")
  .get(getCategories)
  .post(createCategoryValidator, createCategory);
  
router
  .route("/:id")
  .get(getCategoryValidator, getCategory)
  .put(updateCategoryValidator, updateCatergory)
  .delete(deleteCategoryValidator, deleteCategory);

module.exports = router;
