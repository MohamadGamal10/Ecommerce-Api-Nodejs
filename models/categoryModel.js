const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: [true, "Category name must be unique"],
      minlength: [3, "Category name must be at least 3 characters"],
      maxlength: [32, "Category name must be at most 32 characters"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    image: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const setImageUrl = (doc) => {
  if (doc.image) {
    doc.image = `${process.env.BASE_URL}/categories/${doc.image}`;
  }
};

// init => getAll & getOne & updateOne
categorySchema.post("init", (doc) => {
  // return image base url + imageName
  setImageUrl(doc);
});

// save => createOne
categorySchema.post("save", (doc) => {
  // return image base url + imageName
  setImageUrl(doc);
});

const CategoryModel = mongoose.model("Category", categorySchema);
module.exports = CategoryModel;
