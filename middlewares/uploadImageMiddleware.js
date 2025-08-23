const path = require("path");

const multer = require("multer");
const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const ApiError = require("../utils/apiError");

exports.uploadSingleImage = (fieldName = "image") => {
  const multerStorage = multer.memoryStorage();

  const multerFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image")) {
      cb(null, true);
    } else {
      cb(new ApiError("Not an image! Please upload only images", 400), false);
    }
  };
  const upload = multer({ storage: multerStorage, fileFilter: multerFilter });
  return upload.single(fieldName);
};

// product images
// exports.uploadMixOfImages = () => {
//   const multerStorage = multer.memoryStorage();
//   const multerFilter = (req, file, cb) => {
//     if (file.mimetype.startsWith("image")) {
//       cb(null, true);
//     } else {
//       cb(new ApiError("Not an image! Please upload only images", 400), false);
//     }
//   };
//   const upload = multer({ storage: multerStorage, fileFilter: multerFilter });
// };

///////////////////////////////////////////////////////
// old code in category controller

// // 1- Disk Storage => save as a file on disk
// const multerStorage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.join(__dirname, "../uploads/categories"));
//   },
//   //   filename: function (req, file, cb) {
//   //     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
//   //     cb(null, file.fieldname + '-' + uniqueSuffix)
//   //   }
//   filename: function (req, file, cb) {
//     // unique file name such as => category-${id}-Date.now().jpeg
//     const ext = file.mimetype.split("/")[1];
//     const fileName = `category-${uuidv4()}-${Date.now()}.${ext}`;
//     cb(null, fileName);
//   },
// });

// const multerFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith("image")) {
//     cb(null, true);
//   } else {
//     cb(new ApiError("Not an image! Please upload only images", 400), false);
//   }
// };

// const upload = multer({ storage: multerStorage, fileFilter: multerFilter });

// 2- Memory Storage => save as a buffer on memory
// const multerStorage = multer.memoryStorage();

// const multerFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith("image")) {
//     cb(null, true);
//   } else {
//     cb(new ApiError("Not an image! Please upload only images", 400), false);
//   }
// };

// const upload = multer({ storage: multerStorage, fileFilter: multerFilter });
// exports.uploadCategoryImage = upload.single("image");

// exports.resizeImage = asyncHandler((req, res, next) => {
//   const fileName = `category-${uuidv4()}-${Date.now()}.jpeg`;
//   sharp(req.file.buffer)
//     .resize(600, 600)
//     .toFormat("jpeg")
//     .jpeg({
//       quality: 90,
//     })
//     .toFile(path.join(__dirname, `../uploads/categories/${fileName}`));

//   // save the filename to our Database
//   req.body.image = fileName;
//   next();
// });
