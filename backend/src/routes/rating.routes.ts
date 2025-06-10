import { Request, Response, Router } from "express";
import { RatingController } from "../controller/RatingController";

const router = Router();
const ratingController = new RatingController();

router.post("/ratings", async (req: Request, res: Response) => {
  await ratingController.create(req, res);
});

router.get("/ratings/averages", async (req: Request, res: Response) => {
  await ratingController.getAverageRatings(req, res);
});

export default router;
