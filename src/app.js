require("dotenv").config();

const express = require("express");
const sequelize = require("./config/db");
const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();
app.use(express.json());

sequelize.sync().then(() => {
  console.log("Database connected");
  console.log("JWT:", process.env.JWT_SECRET);
});


app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/records", require("./routes/record.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(3000, () => console.log("Server running on port 3000"));