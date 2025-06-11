import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Lecturer } from "../entity/lecturer.entity";
// used to hash password
import bcrypt from "bcrypt";

// controller modeled using week8/activity1 Lab resource 'UserController.ts'

export class LecturerController {
  private lecturerRepository = AppDataSource.getRepository(Lecturer);

// Gets all lecturers

  async getAll(request: Request, response: Response) {
    const lecturers = await this.lecturerRepository.find();
    return response.json(lecturers);
  }

  
// gets a lecturer by their ID

  async getOne(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const lecturer = await this.lecturerRepository.findOne({
      where: { userID: id },
      relations: ["courses", "comments"]  // https://stackoverflow.com/questions/59031198/typeorm-how-to-get-relations-of-relations
    });

    if (!lecturer) {
      return response.status(404).json({ message: "Lecturer not found" });
    }
    return response.json(lecturer);
  }


// creates a new lecturer

  async create(request: Request, response: Response) {
    const { firstName, lastName, email, userName, password, courses } = request.body;

      // form validation
    if (!firstName || firstName.trim().length < 2) {
      return response.status(400).json({ message: "First name must be at least 2 characters long" });
    }

    if (!lastName || lastName.trim().length < 2) {
      return response.status(400).json({ message: "Last name must be at least 2 characters long" });
    }

    if (!userName || userName.trim().length < 2) {
      return response.status(400).json({ message: "Username must be at least 2 characters long" });
    }

    const emailRegex = /^[a-zA-Z0-9]+@(?:[a-zA-Z0-9]+\.)+[A-Za-z]+$/; // https://stackoverflow.com/questions/41348459/regex-in-react-email-validation
    if (!email || !emailRegex.test(email)) { // tests user entered email against validation pattern
      return response.status(400).json({ message: "Invalid email format" });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/; // https://stackoverflow.com/questions/43993008/regex-for-validate-password-in-reactjs
    if (!password || !passwordRegex.test(password)) { // tests user entered password against required regex pattern
      return response.status(400).json({ message: "Password must be at least 8 characters, include one uppercase, one lowercase, and one number" });
    }

    // used to hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const lecturer = this.lecturerRepository.create({
      firstName,
      lastName,
      email,
      userName,
      password: hashedPassword,
      userType: "Lecturer",
      courses
    });

    try {
      const savedLecturer = await this.lecturerRepository.save(lecturer);
      return response.status(201).json(savedLecturer);
    } catch (error) {
      return response.status(400).json({ message: "Error creating lecturer", error });
    }
  }

  
// deletes a lecturer

  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const lecturerToRemove = await this.lecturerRepository.findOne({
      where: { userID: id },
    });

    if (!lecturerToRemove) {
      return response.status(404).json({ message: "Lecturer not found" });
    }

    await this.lecturerRepository.remove(lecturerToRemove);
    return response.json({ message: "Lecturer removed successfully" });
  }


 // updates a lecturer

  async update(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const { firstName, lastName, email, userName, password, courses } = request.body;

    let lecturerToUpdate = await this.lecturerRepository.findOne({
      where: { userID: id },
    });

    if (!lecturerToUpdate) {
      return response.status(404).json({ message: "Lecturer not found" });
    }

    // used to hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    lecturerToUpdate = Object.assign(lecturerToUpdate, {
      firstName,
      lastName,
      email,
      userName,
      password: hashedPassword,
      userType: "Applicant",
      courses
    });

    try {
      const updatedLecturer = await this.lecturerRepository.save(lecturerToUpdate);
      return response.json(updatedLecturer);
    } catch (error) {
      return response.status(400).json({ message: "Error updating lecturer", error });
    }
  }
}