import { Router } from "express";
import { prisma } from "../../lib/prismaClient";

const router = Router();

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.expense.delete({
      where: { id },
    });

    return res.json({ message: "Despesa deletada com sucesso." });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao apagar despesa." });
  }
});

export default router;
