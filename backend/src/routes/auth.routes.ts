import { Router } from "express";
import { AuthController } from "../controller/AuthController";

// routes file modeled using week8/activity1 Lab resource 'user.routes.ts'

const router = Router();
const authController = new AuthController();

router.post("/login", async (req, res) => {
  await authController.login(req, res);
});

export default router;