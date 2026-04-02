import { Router } from "express";
import * as userController from "./user.controller";
import { allowRoles } from "../../middleware/role.middleware";

const router = Router();

// Only ADMIN can create user
router.post("/", allowRoles("ADMIN"), userController.createUser);

// ADMIN + ANALYST can view
router.get("/", allowRoles("ADMIN", "ANALYST"), userController.getUsers);

// Only ADMIN can update
router.patch("/:id", allowRoles("ADMIN"), userController.updateUser);

export default router;