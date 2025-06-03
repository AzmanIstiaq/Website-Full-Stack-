import { Router } from "express";
import { ApplicantController } from "../controller/ApplicantController";

// routes file modeled using week8/activity1 Lab resource 'user.routes.ts'

const router = Router();
const applicantController = new ApplicantController();

router.get("/applicants", async (req, res) => {
  await applicantController.getAll(req, res);
});

router.get("/applicants/:id", async (req, res) => {
  await applicantController.getOne(req, res);
});

router.post("/applicants", async (req, res) => {
  await applicantController.create(req, res);
});

router.put("/applicants/:id", async (req, res) => {
  await applicantController.update(req, res);
});

router.delete("/applicants/:id", async (req, res) => {
  await applicantController.remove(req, res);
});

export default router;