import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Applicant } from "../entity/applicant.entity";
import { Lecturer } from "../entity/lecturer.entity";
import { Repository } from "typeorm";
// used to match with hashed password
import bcrypt from "bcrypt";
// controller modeled using week8/activity1 Lab resource 'UserController.ts'

export class AuthController {
  async login(request: Request, response: Response) {
    const { userName, password, userType } = request.body;

    let repo: Repository<Applicant | Lecturer>;
    if (userType === "Applicant") {
      repo = AppDataSource.getRepository(Applicant);
    } else if (userType === "Lecturer") {
      repo = AppDataSource.getRepository(Lecturer);
    } else {
      return response.status(400).json({ message: "Invalid user type" });
    }

    const user = await repo.findOne({ where: { userName } });

    if (!user) {
      return response.status(401).json({ message: "Username and/or Password incorrect" });
    }

    if (userType === "Applicant" && (user as Applicant).blocked) { // checks if 'Applicant' user has been blocked by admin
      return response.status(403).json({ message: "Your account has been blocked" });
    }

    // match with hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return response.status(401).json({ message: "Username and/or Password incorrect" });
    }

    return response.status(200).json(user);
  }
}