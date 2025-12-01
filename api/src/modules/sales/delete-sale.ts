import { Router } from "express";
import z from "zod";
import { prisma } from "../../lib/prismaClient";

const route = Router();
const schemaParams = z.object({
  saleId: z.string(),
});
route.delete("/sales/:saleId", async (req, res) => {
  try {
    const { saleId } = schemaParams.parse(req.params);

    await prisma.sale.delete({
      where: { id: saleId },
    });

    return res.status(204).send();
  } catch (error) {
    return res.status(400).json({ error: "Erro ao deletar venda" });
  }
});

export default route;
