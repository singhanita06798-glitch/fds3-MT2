require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Campus Lost and Found API is running" }));
app.use("/api/items", require("./routes/item.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch(error => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
