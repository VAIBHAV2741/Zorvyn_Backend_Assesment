import { Router } from "express";
import * as controller from "./finance.controller";
import { allowRoles } from "../../middleware/role.middleware";

const router = Router();

// ADMIN only
router.post("/", allowRoles("ADMIN"), controller.createRecord);

// ADMIN + ANALYST
router.get("/", allowRoles("ADMIN", "ANALYST"), controller.getRecords);

// ADMIN only
router.patch("/:id", allowRoles("ADMIN"), controller.updateRecord);
router.delete("/:id", allowRoles("ADMIN"), controller.deleteRecord);

export default router;