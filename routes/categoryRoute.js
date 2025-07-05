const express = require("express");
const { getCategories, createCategory, getCategory, updateCatergory, deleteCategory } = require("../controllers/categoryController");
const router = express.Router();


router.route("/").get(getCategories).post(createCategory);
router.route("/:id").get(getCategory).put(updateCatergory).delete(deleteCategory);


module.exports = router;
