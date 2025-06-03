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
      relations: ["applicant", "course", "comments"] // https://stackoverflow.com/questions/59031198/typeorm-how-to-get-relations-of-relations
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

  // creates an application

  async create(request: Request, response: Response) {
    const {
      applicantID,
      courseCode,
      semesterYear,
      position,
      availability,
      workExperience,
      skills,
      academicCredentials
    } = request.body;

    try {
      const applicant = await this.applicantRepository.findOne({ where: { userID: applicantID } });
      const course = await this.courseRepository.findOne({ where: { courseCode, semesterYear } });

      if (!applicant || !course) {
        return response.status(400).json({ message: "Invalid applicant or course" });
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
} 
