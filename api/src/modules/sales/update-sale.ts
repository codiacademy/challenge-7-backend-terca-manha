import { Router } from "express";
import z from "zod";
import { prisma } from "../../lib/prismaClient";

const route = Router();

const schemaParams = z.object({
  saleId: z.string(),
});

const schemaBody = z.object({
  name: z.string().min(3).max(100).optional(),
  CPF: z.string().length(11).optional(),
  email: z.email().optional(),
  discount: z.number().min(0).max(100).optional(),
  taxes: z.number().min(0).max(100).optional(),
  commissions: z.number().min(0).max(100).optional(),
  cardFees: z.number().min(0).max(100).optional(),
  totalAmount: z.number().min(0).optional(),
  course: z
    .enum([
      "FULLSTACK",
      "FRONTEND",
      "BACKEND",
      "ENGLISH",
      "AUTOCAD",
      "DATA_SCIENCE",
      "CLEAN_CODE",
      "TI",
      "LINKEDIN",
      "BOOTCAMP_MAGIC",
      "GIT_GITHUB",
      "HTML_CSS_JS",
      "RESULTS_ROUTINE",
      "JS_ADVANCED",
      "DEV_WEB_FUNDAMENTALS",
    ])
    .optional(),
  courseType: z.enum(["ONLINE", "ON_SITE"]).optional(),
});

route.put("/sales/:saleId", async (req, res) => {
  try {
    const { saleId } = schemaParams.parse(req.params);
    const updatedData = schemaBody.parse(req.body);

    const sale = await prisma.sale.update({
      where: { id: saleId },
      data: updatedData,
    });

    return res.status(200).json(sale);
  } catch (error) {
    return res.status(400).json({ error: "Erro ao atualizar venda" });
  }
});

export default route;
