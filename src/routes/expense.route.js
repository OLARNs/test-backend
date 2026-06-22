import { Router } from "express";
import { expenseController } from "../controllers/expense.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { checkRole } from "../middlewares/check-role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createExpenseSchema,
  updateExpenseSchema,
} from "../schemas/expense.schema.js";
import { intIdSchema } from "../schemas/common.schema.js";

export const expenseRouter = Router();

expenseRouter.use(authenticate);

expenseRouter.post(
  "/",
  validate({ body: createExpenseSchema }),
  expenseController.create,
);

expenseRouter.patch(
  "/:id",
  validate({ body: updateExpenseSchema, params: intIdSchema }),
  expenseController.update,
);

expenseRouter.get("/", expenseController.getAll);

expenseRouter.delete(
  "/:id",
  validate({ params: intIdSchema }),
  expenseController.delete,
);
