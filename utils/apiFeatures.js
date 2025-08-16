class ApiFeatures {
  constructor(mongooseQuery, queryString) {
    this.mongooseQuery = mongooseQuery;
    this.queryString = queryString;
  }

  filter() {
    const queryStringObj = { ...this.queryString };
    const excludeFields = ["page", "sort", "limit", "fields", "keyword"];
    excludeFields.forEach((el) => delete queryStringObj[el]);

    // apply filtering using $gte, $gt, $lte, $lt
    let queryStr = JSON.stringify(queryStringObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    this.mongooseQuery = this.mongooseQuery.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(",").join(" ");
      console.log(sortBy);
      this.mongooseQuery = this.mongooseQuery.sort(sortBy);
    } else {
      this.mongooseQuery = this.mongooseQuery.sort("-createdAt");
    }
    return this;
  }

  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(",").join(" ");
      this.mongooseQuery = this.mongooseQuery.select(fields);
    } else {
      this.mongooseQuery = this.mongooseQuery.select("-__v");
    }
    return this;
  }

  search(modelName) {
    if (this.queryString.keyword) {
      let query = {};
      if (modelName === "Products") {
        query = {
          $or: [
            { title: { $regex: this.queryString.keyword, $options: "i" } },
            {
              description: { $regex: this.queryString.keyword, $options: "i" },
            },
          ],
        };
        this.mongooseQuery = this.mongooseQuery.find(query);
      } else {
        query = { name: { $regex: this.queryString.keyword, $options: "i" } };
      }
      this.mongooseQuery = this.mongooseQuery.find(query);
    }
    return this;
  }

  paginate(countDocuments) {
    const page = this.queryString.page || 1;
    const limit = this.queryString.limit || 50;
    const skip = (page - 1) * limit;
    const endIndex = page * limit;

    // Pagination result
    const pagination = {};
    pagination.currentPage = +page;
    pagination.limit = +limit;
    // pagination.numberOfPages = Math.ceil(
    //   this.mongooseQuery.countDocuments() / limit
    // );
    pagination.numberOfPages = Math.ceil(countDocuments / limit);

    // Next and prev Page
    if (endIndex < countDocuments) {
      pagination.next = +page + 1;
    }
    if (skip > 0) {
      pagination.prev = +page - 1;
    }

    this.mongooseQuery = this.mongooseQuery.skip(skip).limit(limit);
    this.paginationResult = pagination;
    return this;
  }
}

module.exports = ApiFeatures;

// code before refactoring
// exports.getProducts = asyncHandler(async (req, res) => {
//   // 1. FILTERING
//   const queryStringObj = { ...req.query };
//   const excludeFields = ["page", "sort", "limit", "fields", "keyword"];
//   excludeFields.forEach((el) => delete queryStringObj[el]);

//   // apply filtering using $gte, $gt, $lte, $lt
//   let queryStr = JSON.stringify(queryStringObj);
//   queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

//   // 2. PAGINATION
//   const page = req.query.page || 1;
//   const limit = req.query.limit || 50;

//   // Build query
//   let mongooseQuery = Product.find(
//     //   {
//     //   price: req.query.price,
//     //   ratingsAverage: req.query.ratingsAverage,
//     // }
//     JSON.parse(queryStr)
//   )
//     // .where("price").equals(req.query.price)
//     // .where("ratingsAverage").equals(req.query.ratingsAverage)
//     .skip((page - 1) * limit)
//     .limit(limit)
//     .populate({
//       path: "category",
//       select: "name -_id",
//     });

//   // 3. SORTING
//   if (req.query.sort) {
//     const sortBy = req.query.sort.split(",").join(" ");
//     console.log(sortBy);
//     mongooseQuery = mongooseQuery.sort(sortBy);
//   } else {
//     mongooseQuery = mongooseQuery.sort("-createdAt");
//   }

//   // 4. Fields Limiting
//   if (req.query.fields) {
//     const fields = req.query.fields.split(",").join(" ");
//     mongooseQuery = mongooseQuery.select(fields);
//   }else{
//     mongooseQuery = mongooseQuery.select("-__v");
//   }

//   // 5. Keyword search
//   if (req.query.keyword) {
//     mongooseQuery = mongooseQuery.find({
//       $or: [
//         { title: { $regex: req.query.keyword, $options: "i" } },
//         { description: { $regex: req.query.keyword, $options: "i" } },
//       ],
//     });
//   }

//   // Execute query
//   const products = await mongooseQuery;

//   res.status(200).json({
//     results: products.length,
//     page,
//     data: products,
//   });
// });
