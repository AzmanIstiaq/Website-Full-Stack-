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

describe("POST /api/applications", () => {
  it("should submit an application with mocked controller", async () => {
    const mockApplicant = { userID: 1 };
    const mockCourse = { // fills mock course data
      courseID: 1,
      courseCode: "COSC2648",
      semesterYear: "Semester 2 2025"
    };

    const mockSavedApp = { // fills mock application data
      applicationID: 1,
      applicant: mockApplicant,
      course: mockCourse,
      availability: "Full Time",
      position: "Tutor",
      skills: ["React", "TypeScript"],
      academicCredentials: "Bachelor in Computer Science",
      workExperience: "2 years"
    };

    const mockAppRepo = { //mocks application repo
      create: jest.fn((data) => data),
      save: jest.fn().mockResolvedValue(mockSavedApp) 
    };
    const mockApplicantRepo = { //mocks applicant repo
      findOne: jest.fn().mockResolvedValue(mockApplicant)
    };
    const mockCourseRepo = { //mocks course repo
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

    // uses actual ApplicationController for test
    const controller = new ApplicationController();
    app.post("/api/applications", async (req, res) => {
         await controller.create(req, res);
            });

    const response = await request(app).post("/api/applications").send({ // sends example data to API
      applicantID: 1,
      courseID: 1,
      availability: "Full Time",
      position: "Tutor",
      skills: ["React", "TypeScript"],
      academicCredentials: "Bachelor in Computer Science",
      workExperience: "2 years"
    });

    expect(response.status).toBe(201); // if success returns 201
    expect(response.body).toEqual(expect.objectContaining(mockSavedApp)); // response body should contain mocked app data
  });
});