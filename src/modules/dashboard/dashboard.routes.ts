import { Router } from "express";
import * as controller from "./dashboard.controller";
import { allowRoles } from "../../middleware/role.middleware";

const router = Router();

// Analysts + Admin
router.get("/summary", allowRoles("ADMIN", "ANALYST"), controller.getSummary);
router.get("/categories", allowRoles("ADMIN", "ANALYST"), controller.getCategoryTotals);
router.get("/trends", allowRoles("ADMIN", "ANALYST"), controller.getTrends);

export default router;