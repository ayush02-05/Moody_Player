const Imagekit = require("imagekit");
const mongoose = require("mongoose");

const imagekit = new Imagekit({
  publicKey: process.env.IMAGEKIT_PUBLICKEY_URL,
  privateKey: process.env.IMAGEKIT_PRIVATEKEY_URL,
  urlEndpoint: process.env.IMAGEKITURL,
});

function uploadfile(file) {
  return new Promise((resolve, reject) => {
    imagekit.upload(
      {
        file: file.buffer,
        fileName: new mongoose.Types.ObjectId().toString(),
        folder: "Cohort_1",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );
  });
}

module.exports = uploadfile;
