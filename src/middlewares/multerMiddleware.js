const multer = require("multer");
const crypto = require("crypto");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const randomName = crypto.randomBytes(8).toString("hex");
    cb(null, `${file.fieldname}-${randomName}`);
  },
});

const fileFilter = (req, file, cb)=>{
    const allowedMimes = ["image/jpg", "image/png", "image/jpeg", "image/gif", "video/mp4"];
}
