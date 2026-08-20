import adminRoutes from "./admin/index.routes.js";
import authRoutes from "./auth.routes.js";
import { Router } from "express";

const router = Router();

router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);

export default router;