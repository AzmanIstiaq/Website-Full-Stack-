import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Application } from "../entity/application.entity";
import { Applicant } from "../entity/applicant.entity";
import { Course } from "../entity/course.entity";

// controller modeled using week8/activity1 Lab resource 'UserController.ts'

export class ApplicationController {
  private applicationRepository = AppDataSource.getRepository(Application);
  private applicantRepository = AppDataSource.getRepository(Applicant);
  private courseRepository = AppDataSource.getRepository(Course);

  // gets all applications

  async getAll(request: Request, response: Response) {
    const applications = await this.applicationRepository.find({
      relations: ["applicant", "course", "comments"]
    });
    return response.json(applications);
  }

  // gets an application by its ID

  async getOne(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const application = await this.applicationRepository.findOne({
      where: { applicationID: id },
      relations: ["applicant", "course", "comments"]
    });

    if (!application) {
      return response.status(404).json({ message: "Application not found" });
    }
    return response.json(application);
  }

  // removes an application

  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const applicationToRemove = await this.applicationRepository.findOne({
      where: { applicationID: id }
    });

    if (!applicationToRemove) {
      return response.status(404).json({ message: "Application not found" });
    }

    await this.applicationRepository.remove(applicationToRemove);
    return response.json({ message: "Application removed successfully" });
  }

  // creates a new application
  
  async create(request: Request, response: Response) {
    const {
      applicantID,
      courseID,
      position,
      availability,
      workExperience,
      skills,
      academicCredentials
    } = request.body;

    try {
      const applicant = await this.applicantRepository.findOne({ where: { userID: applicantID } });
      const course = await this.courseRepository.findOne({ where: { courseID } });

      if (!applicant || !course) {
        return response.status(400).json({ message: "Invalid applicant or course information" });
      }

      const application = this.applicationRepository.create({
        applicant,
        course,
        position,
        availability,
        workExperience,
        skills,
        academicCredentials
      });

      const savedApplication = await this.applicationRepository.save(application);
      return response.status(201).json(savedApplication);
    } catch (error) {
      return response.status(400).json({ message: "Error creating application", error });
    }
  }

  // filter application
  async filterApplications(req: Request, res: Response) {
    const { name, position, availability, skill } = req.query;

    try {
      let query = this.applicationRepository
        .createQueryBuilder("application")
        .leftJoinAndSelect("application.applicant", "applicant");

      if (name) {
        query.andWhere("applicant.firstName LIKE :name OR applicant.lastName LIKE :name", 
          { name: `%${name}%` }
        );
      }

      if (position) {
        query.andWhere("application.position = :position", { position });
      }

      if (availability) {
        query.andWhere("application.availability = :availability", { availability });
      }

      if (skill) {
        query.andWhere("application.skills LIKE :skill", { skill: `%${skill}%` });
      }
      

      const filteredApplications = await query.getMany();
      return res.status(200).json(filteredApplications);
      } catch (error: any) {
      return res.status(500).json({
        message: "Failed to filter applications.",
        error: error.message || error,
      });
    }
  }

  async updateRating(req: Request, res: Response) {
    const { id } = req.params;
    const { rating, comment } = req.body;

    try {
      const appRepo = AppDataSource.getRepository(Application);
      const application = await appRepo.findOneBy({ applicationID: Number(id) });

      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }

      await appRepo.save(application);

      return res.status(200).json(application);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to update rating" });
    }
  }
} 
