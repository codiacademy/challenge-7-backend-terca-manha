import { Router } from "express";
import z from "zod";
import { prisma } from "../../lib/prismaClient";

const schemaParams = z.object({
  userId: z.string(),
});

const route = Router();

route.get("/sales/:userId", async (req, res) => {
  try {
    const { userId } = schemaParams.parse(req.params);

    const sales = await prisma.sale.findMany({
      where: { userId },
      select: {
        createdAt: true,
        id: true,
        name: true,
        email: true,
        discount: true,
        taxes: true,
        commissions: true,
        cardFees: true,
        courseType: true,
        totalAmount: true,
        finalAmount: true,
      },
    });

    return res.status(200).json({ sales });
  } catch (error) {
    return res.status(400).json({ error: "Erro ao buscar vendas" });
  }
});

export default route;
