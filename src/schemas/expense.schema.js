import z from "zod";

export const createExpenseSchema = z.object({
  title: z.string("Title must be a string").trim().min(1, "Title is required"),
  amount: z
    .number("Amount must be a number")
    .positive("Amount must be greater than 0"),
  type: z.enum(["EXPENSE", "INCOME"], {
    message: "Type must be EXPENSE or INCOME",
  }),
  transactionDate: z.string("Invalid iso date format"),
});

export const updateExpenseSchema = createExpenseSchema.partial();
