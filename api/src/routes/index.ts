import { Router } from "express";
import userRoutes from "./userRoutes";
import salesRoutes from "./salesRoutes";
import expensesRoutes from "./expensesRoutes";

const router = Router();

router.use("/users", userRoutes);
router.use("/sales", salesRoutes);
router.use("/expenses", expensesRoutes);

export default router;
