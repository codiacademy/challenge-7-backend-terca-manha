import Router from "express";
import createSale from "../modules/sales/create-sales";
import deleteSale from "../modules/sales/delete-sale";
import getAllSales from "../modules/sales/get-all-sales";
import getSaleDetails from "../modules/sales/get-sale-details";
import updateSale from "../modules/sales/update-sale";

const router = Router();

router.post("/", createSale);
router.get("/", getAllSales);
router.get("/:id", getSaleDetails);
router.put("/:id", updateSale);
router.delete("/:id", deleteSale);

export default router;
