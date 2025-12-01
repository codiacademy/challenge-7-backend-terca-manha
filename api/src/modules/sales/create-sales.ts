import { Router } from "express";
import z from "zod";
import { prisma } from "../../lib/prismaClient";

const route = Router();

const schemaBody = z.object({
  name: z.string().min(3).max(100),
  CPF: z.string().length(11),
  email: z.email(),
  discount: z.number().min(0).max(100),
  taxes: z.number().min(0).max(100),
  commissions: z.number().min(0).max(100),
  cardFees: z.number().min(0).max(100),
  totalAmount: z.number().min(0),
  course: z.enum([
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
  ]),
  courseType: z.enum(["ONLINE", "ON_SITE"]),
});

const schemaParams = z.object({
  userId: z.string(),
});

route.post("/sales/:userId", async (req, res) => {
  try {
    const { userId } = schemaParams.parse(req.params);
    const {
      CPF,
      cardFees,
      commissions,
      course,
      courseType,
      discount,
      email,
      name,
      taxes,
      totalAmount,
    } = schemaBody.parse(req.body);

    const finalSaleValue =
      totalAmount - discount - taxes - cardFees - commissions;
    const sale = await prisma.sale.create({
      data: {
        userId,
        CPF,
        cardFees,
        commissions,
        course,
        courseType,
        discount,
        email,
        name,
        taxes,
        totalAmount,
        finalAmount: finalSaleValue,
      },
    });

    return res.status(201).json({ sale, message: "Venda criada com sucesso" });
  } catch (error) {
    return res.status(400).json({ error: "Erro ao criar venda" });
  }
});

export default route;
