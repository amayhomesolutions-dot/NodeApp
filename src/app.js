const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const propertyRoutes = require("./routes/propertyRoutes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/health", (req, res) => {
  console.log("api call received");
  res.json({
    success: true,
    message: "Backend Running Successfully",
  });
});

app.use("/api/properties", propertyRoutes);

module.exports = app;
