import { Router } from "express";
import z from "zod";
import { prisma } from "../../lib/prismaClient";

const route = Router();

const schemaParams = z.object({
  saleId: z.string(),
});

route.get("/sales/:saleId", async (req, res) => {
  try {
    const { saleId } = schemaParams.parse(req.params);

    const sale = await prisma.sale.findUnique({
      where: { id: saleId },
    });

    return res.status(200).json({ sale });
  } catch (error) {
    return res.status(400).json({ error: "Erro ao buscar detalhes da venda" });
  }
});

export default route;
