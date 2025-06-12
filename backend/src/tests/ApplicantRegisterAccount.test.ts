import express from "express";
import request from "supertest";
import { ApplicantController } from "../controller/ApplicantController";
import { AppDataSource } from "../data-source";
import bcrypt from "bcrypt";

// This test checks to see if Applicant can register account successfully given appropriate inputs 

// mock database
jest.mock("../data-source", () => {
  const actual = jest.requireActual("../data-source");
  return {
    ...actual,
    AppDataSource: {
      ...actual.AppDataSource,
      getRepository: jest.fn(),
    },
  };
});

// mock bcrypt hash function
jest.mock("bcrypt", () => ({
  hash: jest.fn(),
}));



describe("POST /api/applicants - Register New Applicant", () => {
  it("should register a new applicant and return 201", async () => {
    const mockApplicantRepo = {
      create: jest.fn((data) => data),
      save: jest.fn().mockImplementation((applicant) => ({
        ...applicant,
        userID: 1,
      })),
    };
    // mock Applicant repo 
    (AppDataSource.getRepository as jest.Mock).mockImplementation((entity) => {
      if (entity.name === "Applicant") return mockApplicantRepo;
    });
    // initialise express
    const app = express();
    app.use(express.json());

    // use actual Controller API for test
    const controller = new ApplicantController();
    app.post("/api/applicants", async (req, res) => {
      try {
        await controller.create(req, res);
      } catch {
        res.status(500).send("Internal test error");
      }
    });

    const response = await request(app)
      .post("/api/applicants")
      .send({
        firstName: "Bob",
        lastName: "Smith",
        email: "bob@example.com",
        userName: "bobsmith",
        password: "Password1",
      });

    expect(response.status).toBe(201); // if 201 successfull POST
    expect(response.body).toEqual(expect.objectContaining({
      firstName: "Bob",
      lastName: "Smith",
      email: "bob@example.com",
      userName: "bobsmith",
      userType: "Applicant",
      userID: 1,
    }));

    expect(bcrypt.hash).toHaveBeenCalledWith("Password1", 10);
    expect(mockApplicantRepo.save).toHaveBeenCalled();
  });
});