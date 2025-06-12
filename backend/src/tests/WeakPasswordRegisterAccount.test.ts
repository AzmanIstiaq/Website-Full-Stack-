import express from "express";
import request from "supertest";
import { LecturerController } from "../controller/LecturerController";
import { AppDataSource } from "../data-source";
import bcrypt from "bcrypt";

// This tests password strength of user input against pattern requirements.

// mocks database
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
// mocks bcrypt
jest.mock("bcrypt", () => ({
  hash: jest.fn(),
}));



describe("POST /api/lecturers weak password test", () => {
  it("should return 400 if password does not meet strength requirements", async () => {
    // mock repo, shouldent get triggered as will return error, prior to call.
    (AppDataSource.getRepository as jest.Mock).mockImplementation(() => ({
      create: jest.fn(),
      save: jest.fn(),
    }));
    // initialize express
    const app = express();
    app.use(express.json());

    // use actual LecturerController for test
    const controller = new LecturerController();
    app.post("/api/lecturers", async (req, res) => {
      await controller.create(req, res);
    });

    const res = await request(app).post("/api/lecturers").send({ // send example registration data to API with weak password
      firstName: "Alan",
      lastName: "Smith",
      email: "alan.smith@example.com",
      userName: "alansmith",
      password: "weakpass", // not strong password
    });

    expect(res.status).toBe(400); // expects error response 400
    expect(res.body.message).toMatch(/Password must be at least 8 characters, include one uppercase, one lowercase, and one number/i); // error message return
    expect(bcrypt.hash).not.toHaveBeenCalled(); // this wont be called as error will return, prior to bcrypt function
  });
});