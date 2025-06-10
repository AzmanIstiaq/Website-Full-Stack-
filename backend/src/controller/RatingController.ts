import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Rating } from "../entity/rating.entity";
import { Application } from "../entity/application.entity";
import { Lecturer } from "../entity/lecturer.entity";

export class RatingController {
  async create(req: Request, res: Response): Promise<Response> {
  const { applicationID, lecturerID, rank, comment } = req.body;

  try {
    const appRepo = AppDataSource.getRepository(Application);
    const lecturerRepo = AppDataSource.getRepository(Lecturer);
    const ratingRepo = AppDataSource.getRepository(Rating);

    const application = await appRepo.findOneBy({ applicationID });
    const lecturer = await lecturerRepo.findOneBy({ userID: lecturerID });

    if (!application || !lecturer) {
      return res.status(404).json({ error: "Application or Lecturer not found" });
    }

    const existingRating = await ratingRepo.findOne({
      where: { application: { applicationID }, lecturer: {userID: lecturerID} }
    });

    if (existingRating) {
      existingRating.rank = rank;
      existingRating.comment = comment;
      const updated = await ratingRepo.save(existingRating);
      return res.status(200).json(updated);
    } else {
      const newRating = ratingRepo.create({
        application,
        lecturer,
        rank,
        comment,
      });
      const result = await ratingRepo.save(newRating);
      return res.status(201).json(result);
    }
  } catch (err) {
    return res.status(500).json({ error: "Could not save rating" });
  }
}

  async getAverageRatings(req: Request, res: Response): Promise<Response> {
    try {
      const result = await AppDataSource
        .getRepository(Rating)
        .createQueryBuilder("rating")
        .select("rating.applicationId", "applicationID")
        .addSelect("AVG(rating.rank)", "avgRank")
        .groupBy("rating.applicationId")
        .getRawMany();

      return res.json(result);
    } catch (err) {
      return res.status(500).json({ error: "Could not fetch averages" });
    }
  }

  
}
