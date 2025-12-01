import { Router } from "express";
import prisma from "../../config/prismaClient";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { expirationDate, description, value, status, category, userId } =
      req.body;

    const expense = await prisma.expense.create({
      data: {
        expirationDate: new Date(expirationDate),
        description,
        value,
        status,
        category,
        userId,
      },
    });

    return res.json(expense);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao criar despesa" });
  }
});

export default router;
