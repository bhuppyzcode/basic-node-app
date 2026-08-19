import * as authController from "../controllers/auth/auth.controller.js";
import * as authValidator from "../validators/auth.validator.js";
import validate from "../middlewares/validate.middleware.js";
import { Router } from "express";

const router = Router();

router.post(
  "/login",
  validate(authValidator.login),
  authController.login
)

router.post(
  "/signup",
  validate(authValidator.signup),
  authController.signup
)

export default router;