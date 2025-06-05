import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Course } from "../entity/course.entity";

// controller modeled using week8/activity1 Lab resource 'UserController.ts'

export class CourseController {
  private courseRepository = AppDataSource.getRepository(Course);


  //gets all courses

  async getAll(request: Request, response: Response) {
    const courses = await this.courseRepository.find({
      relations: ["lecturers"] // https://stackoverflow.com/questions/59031198/typeorm-how-to-get-relations-of-relations
    });

    return response.json(courses);
  }

  // gets a course

async getOne(request: Request, response: Response) {
  const id = parseInt(request.params.id);

  const course = await this.courseRepository.findOne({
    where: { courseID: id },
    relations: ["lecturers"],
  });

  if (!course) {
    return response.status(404).json({ message: "Course not found" });
  }

  return response.json(course);
}
}