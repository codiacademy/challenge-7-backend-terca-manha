import Router from "express";
import createExpense from "../modules/expenses/create-expense";
import deleteExpense from "../modules/expenses/delete-expense";
import getAllExpenses from "../modules/expenses/get-all-expenses";
import getExpenseDetails from "../modules/expenses/get-expense-details";
import updateExpense from "../modules/expenses/update-expense";

const router = Router();

router.post("/", createExpense);
router.get("/", getAllExpenses);
router.get("/:id", getExpenseDetails);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;
