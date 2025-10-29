//server database s connect kese hoga

const { default: mongoose } = require("mongoose");

function ConnectTODB() {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("Connected To DataBase✅");
    })
    .catch((err) => {
      console.error("Error while Connecting To database ", err);
    });
}

module.exports = ConnectTODB;
