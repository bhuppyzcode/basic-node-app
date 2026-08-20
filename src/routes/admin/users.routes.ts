import * as usersController from "../../controllers/admin/users.controller.js";
import * as usersValidators from "../../validators/common/users.validator.js";
import validate from "../../middlewares/validate.middleware.js";
import { Router } from "express";

const router = Router();

// Create user ——————————————————————————————
router.post(
  "/",
  validate(usersValidators.createUserSchema),
  usersController.createOne
);

// Get all users ——————————————————————————————
router.get(
  "/",
  validate(usersValidators.userRoleQuerySchema, "query"),
  usersController.getAll
);

// Get single user ——————————————————————————————
router.get(
  "/:id",
  validate(usersValidators.userIdParamsSchema, "params"),
  usersController.getOne
);

// Delete single user ——————————————————————————————
router.delete(
  "/:id",
  validate(usersValidators.userIdParamsSchema, "params"),
  usersController.deleteOne
);

// Update single user ——————————————————————————————
router.put(
  "/:id",
  validate(usersValidators.userIdParamsSchema, "params"),
  validate(usersValidators.updateUserSchema),
  usersController.updateOne
);

export default router;