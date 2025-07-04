const Category = require("../models/categoryModel");

exports.createCategory = (req, res) => {
  const name = req.body.name;
  console.log(req.body);

  const newCategory = new Category({
    name,
  });

  newCategory
    .save()
    .then((category) => {
      res.status(201).json({
        status: "success",
        data: {
          category,
        },
      });
    })
    .catch((err) => {
      res.status(400).json({
        status: "fail",
        message: err,
      });
    });
};
