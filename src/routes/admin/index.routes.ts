import usersRoutes from "./users.routes.js";
import { Router } from "express";

const router = Router();

router.use("/users", usersRoutes);

export default router;