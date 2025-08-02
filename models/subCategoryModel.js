const mongoose = require("mongoose");

const subCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Sub category name is required"],
      unique: [true, "Sub category name must be unique"],
      minlength: [3, "Sub category name must be at least 3 characters"],
      maxlength: [32, "Sub category name must be at most 32 characters"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "Category",
      required: [true, "Sub category must belong to a Parent category"],
    },
    image: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const SubCategoryModel = mongoose.model("SubCategory", subCategorySchema);
module.exports = SubCategoryModel;
