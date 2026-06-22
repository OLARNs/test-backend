import express from "express";
import { env } from "./config/env.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import morgan from "morgan";
import { authRouter } from "./routes/auth.route.js";
import { expenseRouter } from "./routes/expense.route.js";
import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());
app.use(morgan("dev"));

app.use("/auth", authRouter);
app.use("/expenses", expenseRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

app.listen(env.PORT, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`server running on port: ${env.PORT}`);
});
