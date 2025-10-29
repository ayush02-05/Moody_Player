const app = require("./src/app");
const ConnectTODB = require("./src/db/db");

app.listen(3000, () => {
  console.log("Server is Stated at port 3000 ✅");
  ConnectTODB();
});
