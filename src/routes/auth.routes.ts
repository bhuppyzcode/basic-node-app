import * as authController from "../controllers/auth/auth.controller.js";
import * as authValidator from "../validators/auth.validator.js";
import validate from "../middlewares/validate.middleware.js";
import { Router } from "express";

const router = Router();

// User login ——————————————————————————————
router.post(
  "/login",
  validate(authValidator.login),
  authController.login
)

// User Signup ——————————————————————————————
router.post(
  "/signup",
  validate(authValidator.signup),
  authController.signup
)

// Admin | User Logout ——————————————————————————————
router.post(
  "/logout",
  authController.logout
)

// Admin | User refresh token ——————————————————————————————
router.post(
  "/refresh",
  authController.refreshToken
)

export default router;