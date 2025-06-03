import { Router } from "express";
import { CommentController } from "../controller/CommentController";

// routes file modeled using week8/activity1 Lab resource 'user.routes.ts'

const router = Router();
const commentController = new CommentController();

router.get("/comments", async (req, res) => {
  await commentController.getAll(req, res);
});

router.get("/comments/:id", async (req, res) => {
  await commentController.getOne(req, res);
});

router.post("/comments", async (req, res) => {
  await commentController.create(req, res);
});

router.put("/comments/:id", async (req, res) => {
  await commentController.update(req, res);
});

router.delete("/comments/:id", async (req, res) => {
  await commentController.remove(req, res);
});

export default router;