import { adminLogin } from "../../controllers/auth/auth.controller.js";
import authorize from "../../middlewares/permission.middleware.js";
import authenticate from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import { USER_ROLES } from "../../constants/user.constants.js";
import { login } from "../../validators/auth.validator.js";
import usersRoutes from "./users.routes.js";
import { Router } from "express";

const router = Router();

router.use(
  "/login",
  validate(login),
  adminLogin
);

router.use(
  "/users",
  // authenticate,
  // authorize(USER_ROLES.ADMIN),
  usersRoutes
);

export default router;