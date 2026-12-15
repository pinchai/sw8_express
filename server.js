const express = require("express");

const app = express();
app.use(express.json());

const productRoutes = require("./routes/product.route");

app.use("/api/", productRoutes);
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});