const express = require("express");
const connectDB = require("./src/config/db");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;
const productRoutes = require("./src/routes/productRoutes");
const userRoutes = require("./src/routes/userRoutes");
require("dotenv").config();
connectDB();
app.use(
  cors({
    origin: "*", // All reuqests from any origin are allowed
    methods: ["GET", "POST", "PUT", "DELETE"],
    // credentials: true,
  })
);

app.use(express.json());

app.use("/products", productRoutes);
app.use("/auth", userRoutes);

app.listen(port, () => {
  console.log(`App running in port:${port}`);
});

module.exports = app;
