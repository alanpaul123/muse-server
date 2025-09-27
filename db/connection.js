const mongoose = require("mongoose");
const connection_string = process.env.CONNECTION_STRING;
mongoose
  .connect(connection_string)
  .then((res) => console.log("Server has been connected to Database"))
  .catch((error) => console.log(error));
