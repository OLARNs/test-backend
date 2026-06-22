import { prisma } from "../db/prisma.js";
import { createError } from "../utils/create-error.js";

export const expenseService = {};

expenseService.create = (userId, input) =>
  prisma.expense.create({
    data: {
      userId: Number(userId),
      ...input,
      amount: Number(input.amount),
      transactionDate: input.transactionDate
        ? new Date(input.transactionDate)
        : new Date(),
    },
  });

expenseService.update = async (id, userId, input) => {
  const expense = await prisma.expense.findUnique({
    where: { id: Number(id) },
  });
  if (!expense) {
    createError(404, `Expense item with id: ${id} not found`);
  }

  if (Number(userId) !== expense.userId) {
    createError(403, "You do not have permission to perform this action");
  }

  const transactionDate = input.transactionDate
    ? new Date(input.transactionDate)
    : input.transactionDate === null
      ? null
      : undefined;

  return prisma.expense.update({
    where: { id: Number(id) },
    data: {
      ...input,
      amount: input.amount ? Number(input.amount) : undefined,
      transactionDate,
    },
  });
};

expenseService.findAll = (userId) =>
  prisma.expense.findMany({
    where: { userId: Number(userId) },
    orderBy: {
      updatedAt: "desc",
    },
  });

expenseService.findOne = async (id, userId) => {
  const expense = await prisma.expense.findUnique({
    where: { id: Number(id) },
  });
  if (!expense) {
    createError(404, `Expense item with id: ${id} not found`);
  }
  if (expense.userId !== Number(userId)) {
    createError(403, "You do not have permission to perform this action");
  }
  return expense;
};

expenseService.deleteExpense = async (id, userId) => {
  const expense = await prisma.expense.findUnique({
    where: { id: Number(id) },
  });

  if (!expense) {
    createError(404, `Expense item with id: ${id} not found`);
  }

  if (expense.userId !== Number(userId)) {
    createError(403, "You do not have permission to perform this action");
  }

  return await prisma.expense.delete({
    where: { id: Number(id) },
  });
};
