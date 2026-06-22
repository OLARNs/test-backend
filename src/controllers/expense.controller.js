import { expenseService } from "../services/expense.service.js";

export const expenseController = {};

expenseController.create = async (req, res) => {
  const expense = await expenseService.create(req.user.id, req.body);
  res.status(201).json({ expense });
};

expenseController.update = async (req, res) => {
  const expense = await expenseService.update(
    req.params.id,
    req.user.id,
    req.body,
  );
  res.status(200).json({ expense });
};

expenseController.getAll = async (req, res) => {
  const expenses = await expenseService.findAll(req.user.id);
  res.status(200).json({ expenses });
};

expenseController.delete = async (req, res) => {
  await expenseService.deleteExpense(req.params.id, req.user.id);
  res.status(204).send();
};
