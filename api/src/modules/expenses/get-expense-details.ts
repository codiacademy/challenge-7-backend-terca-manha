import { Router } from "express";
import { prisma } from "../../lib/prismaClient";

const router = Router();

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const expense = await prisma.expense.findUnique({
      where: { id },
    });

    if (!expense) {
      return res.status(404).json({ error: "Despesa não encontrada." });
    }

    return res.json(expense);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar despesa." });
  }
});

export default router;
