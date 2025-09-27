require("dotenv").config();
const cors = require("cors");
const express = require("express");
const { connectCloudinary } = require("./configs/cloudinary.js");
const app = express();
const router = require("./routes/router.js");
require("./db/connection");
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
connectCloudinary();

app.use(router);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Cart Muse Server started at port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send(
    `<h1 style="color:red;"> Ecommerce server has started at ${PORT} </h1>`
  );
});
