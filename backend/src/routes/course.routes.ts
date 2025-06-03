import { Router } from "express";
import { CourseController } from "../controller/CourseController";

// routes file modeled using week8/activity1 Lab resource 'user.routes.ts'

const router = Router();
const courseController = new CourseController();

router.get("/courses", async (req, res) => {
  await courseController.getAll(req, res);
});

router.get("/courses/:courseCode/:semesterYear", async (req, res) => {
  await courseController.getOne(req, res);
});

export default router;