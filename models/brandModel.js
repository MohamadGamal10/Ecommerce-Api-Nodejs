const mongoose = require("mongoose");

const brandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Brand name is required"],
      unique: [true, "Brand name must be unique"],
      minlength: [3, "Brand name must be at least 3 characters"],
      maxlength: [32, "Brand name must be at most 32 characters"],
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
    doc.image = `${process.env.BASE_URL}/brands/${doc.image}`;
  }
};

// init => getAll & getOne & updateOne
brandSchema.post("init", (doc) => {
  // return image base url + imageName
  setImageUrl(doc);
});

// save => createOne
brandSchema.post("save", (doc) => {
  // return image base url + imageName
  setImageUrl(doc);
});

const BrandModel = mongoose.model("Brand", brandSchema);
module.exports = BrandModel;
