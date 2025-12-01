import { Router } from "express";
import { prisma } from "../../lib/prismaClient";

const router = Router();

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { expirationDate, description, value, status, category } = req.body;

    const updated = await prisma.expense.update({
      where: { id },
      data: {
        expirationDate: new Date(expirationDate),
        description,
        value,
        status,
        category,
      },
    });

    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao atualizar despesa." });
  }
});

export default router;
