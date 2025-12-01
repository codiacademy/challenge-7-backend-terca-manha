import { Router } from "express";
import { prisma } from "../../lib/prismaClient";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const expenses = await prisma.expense.findMany({
      orderBy: { createdAt: "desc" },
    });

    return res.json(expenses);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar despesas." });
  }
});

export default router;
