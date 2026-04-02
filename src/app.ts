import express from "express";
import cors from "cors";

import userRoutes from "./modules/user/user.routes";
import financeRoutes from "./modules/finance/finance.routes";
import dashboardRoutes from "./modules/dashboard/dashboard.routes";

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Health Check Route
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

// ✅ Routes
app.use("/users", userRoutes);
app.use("/records", financeRoutes);
app.use("/dashboard", dashboardRoutes);

// ❗ 404 Handler (VERY IMPORTANT in production)
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// ✅ Global Error Handler
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error(err);

    res.status(err.status || 500).json({
      message: err.message || "Internal Server Error",
    });
  }
);

export default app;