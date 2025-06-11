import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Applicant } from "../entity/applicant.entity";
// used to hashPassword
import bcrypt from "bcrypt";
// controller modeled using week8/activity1 Lab resource 'UserController.ts'

export class ApplicantController {
  private applicantRepository = AppDataSource.getRepository(Applicant);

  
 // gets all applicants from the database
   
  async getAll(request: Request, response: Response) {
    const applicants = await this.applicantRepository.find();
    return response.json(applicants);
  }

  
 // gets an applicant by their ID
   
  async getOne(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const applicant = await this.applicantRepository.findOne({
      where: { userID: id },
    });

    if (!applicant) {
      return response.status(404).json({ message: "Applicant not found" });
    }

    return response.json(applicant);
  }

 
 // creates a new applicant

async create(request: Request, response: Response) {
  const { firstName, lastName, email, userName, password } = request.body;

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

  // hashing password
  const hashedPassword = await bcrypt.hash(password, 10);

  const applicant = this.applicantRepository.create({
    firstName,
    lastName,
    email,
    userName,
    password: hashedPassword,
    userType: "Applicant"
  });

  try {
    const savedApplicant = await this.applicantRepository.save(applicant);
    return response.status(201).json(savedApplicant);
  } catch (error) {
    return response.status(400).json({ message: "Error creating applicant", error });
  }
}


   // removes an applicant by ID
   
  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const applicantToRemove = await this.applicantRepository.findOne({
      where: { userID: id },
    });

    if (!applicantToRemove) {
      return response.status(404).json({ message: "Applicant not found" });
    }

    await this.applicantRepository.remove(applicantToRemove);
    return response.json({ message: "Applicant removed successfully" });
  }

  // Updates an applicant
   
  async update(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const { firstName, lastName, email, userName, password } = request.body;

    let applicantToUpdate = await this.applicantRepository.findOne({
      where: { userID: id },
    });

    if (!applicantToUpdate) {
      return response.status(404).json({ message: "Applicant not found" });
    }

    // hashing password
    const hashedPassword = await bcrypt.hash(password, 10);

    applicantToUpdate = Object.assign(applicantToUpdate, {
      firstName,
      lastName,
      email,
      userName,
      password: hashedPassword,
      userType: "Applicant"
    });

    try {
      const updatedApplicant = await this.applicantRepository.save(applicantToUpdate);
      return response.json(updatedApplicant);
    } catch (error) {
      return response.status(400).json({ message: "Error updating applicant", error });
    }
  }
}