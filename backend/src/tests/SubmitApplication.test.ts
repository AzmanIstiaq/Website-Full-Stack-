import express from "express";
import request from "supertest";
import { ApplicationController } from "../controller/ApplicationController";
import { AppDataSource } from "../data-source";

// this test mocks the submission of an application POST to api/applications

// Mock database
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

describe("POST /api/applications (integration with Express)", () => {
  it("should submit an application with mocked controller in Express", async () => {
    const mockApplicant = { userID: 1 };
    const mockCourse = {
      courseID: 1,
      courseCode: "COSC2648",
      semesterYear: "Semester 2 2025"
    };

    const mockSavedApp = {
      applicationID: 1,
      applicant: mockApplicant,
      course: mockCourse,
      availability: "Full Time",
      position: "Tutor",
      skills: ["React", "TypeScript"],
      academicCredentials: "Bachelor in Computer Science",
      workExperience: "2 years"
    };

    const mockAppRepo = {
      create: jest.fn((data) => data),
      save: jest.fn().mockResolvedValue(mockSavedApp)
    };
    const mockApplicantRepo = {
      findOne: jest.fn().mockResolvedValue(mockApplicant)
    };
    const mockCourseRepo = {
      findOne: jest.fn().mockResolvedValue(mockCourse)
    };

    (AppDataSource.getRepository as jest.Mock).mockImplementation((entity) => {
      const name = entity.name;
      if (name === "Applicant") return mockApplicantRepo;
      if (name === "Course") return mockCourseRepo;
      return mockAppRepo;
    });

    // run express app
    const app = express();
    app.use(express.json());

    const controller = new ApplicationController();
    app.post("/api/applications", async (req, res) => {
         await controller.create(req, res);
            });

    const response = await request(app).post("/api/applications").send({
      applicantID: 1,
      courseID: 1,
      availability: "Full Time",
      position: "Tutor",
      skills: ["React", "TypeScript"],
      academicCredentials: "Bachelor in Computer Science",
      workExperience: "2 years"
    });

    expect(response.status).toBe(201);
    expect(response.body).toEqual(expect.objectContaining(mockSavedApp));
  });
});