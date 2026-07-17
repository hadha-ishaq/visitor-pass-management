const express = require("express");
const app = express();

const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");

// Routers
const userRouter = require("./routes/userRoutes");
const agencyRouter = require("./routes/agencyRoutes");
const passRouter = require("./routes/passRoutes");
const dashboardRouter = require("./routes/dashboardRoutes");
const appointmentRouter = require("./routes/appointmentRoutes");

app.use(express.json());
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

app.use("/api/users", userRouter);
app.use("/api/agencies", agencyRouter);
app.use("/api/passes", passRouter);
app.use("/api/appointments", appointmentRouter);
app.use("/api/dashboard", dashboardRouter);

const PORT = process.env.PORT;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `app is running on http://localhost:${PORT} & connected to DB`,
      );
    });
  })
  .catch((err) => console.error(err.message));
