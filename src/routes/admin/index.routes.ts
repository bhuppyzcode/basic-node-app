import { adminLogin } from "../../controllers/auth/auth.controller.js";
import validate from "../../middlewares/validate.middleware.js";
import { login } from "../../validators/auth.validator.js";
import usersRoutes from "./users.routes.js";
import { Router } from "express";

const router = Router();

router.use(
  "/login",
  validate(login),
  adminLogin
);

router.use("/users", usersRoutes);

export default router;