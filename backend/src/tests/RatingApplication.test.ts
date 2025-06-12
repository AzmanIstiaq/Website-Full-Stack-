import express from "express";
import request from "supertest";
import { RatingController } from "../controller/RatingController";
import { AppDataSource } from "../data-source";
import { Application } from "../entity/application.entity";
import { Lecturer } from "../entity/lecturer.entity";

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

describe("POST /api/ratings - create new rating", () => {
  it("should create a new rating and return 201", async () => {
    const mockApp = { applicationID: 1 } as Application;
    const mockLecturer = { userID: 2 } as Lecturer;

    const mockRatingRepo = {
      findOne: jest.fn().mockResolvedValue(undefined), // mocks no existing rating
      create: jest.fn((data) => data),
      save: jest.fn().mockImplementation((rating) => ({
        ...rating,
        id: 1,
      })),
    };

    const mockAppRepo = {
      findOneBy: jest.fn().mockResolvedValue(mockApp), //mocks findOne function
    };

    const mockLecturerRepo = {
      findOneBy: jest.fn().mockResolvedValue(mockLecturer), //mocks findOne function
    };

    //mocks repositories
    (AppDataSource.getRepository as jest.Mock).mockImplementation((entity) => {
      const name = entity.name;
      if (name === "Application") return mockAppRepo;
      if (name === "Lecturer") return mockLecturerRepo;
      return mockRatingRepo; 
    });
    // initializes express 
    const app = express();
    app.use(express.json());

    //uses actual RatingController API for test
    const controller = new RatingController();
    app.post("/api/ratings", async (req, res) => {
      await controller.create(req, res);
    });

    const response = await request(app)
      .post("/api/ratings") //API route
      .send({ // rating submission details
        applicationID: 1,
        lecturerID: 2,
        rank: 6,
        comment: "Good application",
      });
      // expected responses
    expect(response.status).toBe(201); //expects success outcome
    expect(response.body).toEqual(expect.objectContaining({
      id: 1,
      rank: 6,
      comment: "Good application",
    }));
    
    expect(mockRatingRepo.save).toHaveBeenCalled(); //if success function should be called
    expect(mockAppRepo.findOneBy).toHaveBeenCalledWith({ applicationID: 1 });
    expect(mockLecturerRepo.findOneBy).toHaveBeenCalledWith({ userID: 2 }); 
  });
});