import { Router } from "express";
import { ApplicationController } from "../controller/ApplicationController";

// routes file modeled using week8/activity1 Lab resource 'user.routes.ts'

const router = Router();
const applicationController = new ApplicationController();

router.get("/applications", async (req, res) => {
  await applicationController.getAll(req, res);
});

router.get("/applications/:id", async (req, res) => {
  await applicationController.getOne(req, res);
});

router.post("/applications", async (req, res) => {
  await applicationController.create(req, res);
});

router.delete("/applications/:id", async (req, res) => {
  await applicationController.remove(req, res);
});

router.patch("/applications/:id/rank", async (req, res) => {
  await applicationController.updateRating(req, res);
});

export default router;