import express from "express";
import request from "supertest";
import { LecturerController } from "../controller/LecturerController";
import { AppDataSource } from "../data-source";
import bcrypt from "bcrypt";

// This tests password strength of user input against requirements.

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

jest.mock("bcrypt", () => ({
  hash: jest.fn(),
}));



describe("POST /api/lecturers – weak password", () => {
  it("should return 400 if password does not meet strength requirements", async () => {
    // mock repo, shouldent get triggered as will return error prior to call.
    (AppDataSource.getRepository as jest.Mock).mockImplementation(() => ({
      create: jest.fn(),
      save: jest.fn(),
    }));

    const app = express();
    app.use(express.json());

    const controller = new LecturerController();
    app.post("/api/lecturers", async (req, res) => {
      await controller.create(req, res);
    });

    const res = await request(app).post("/api/lecturers").send({
      firstName: "Alan",
      lastName: "Smith",
      email: "alan.smith@example.com",
      userName: "alansmith",
      password: "weakpass", // not strong password
    });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Password must be at least 8 characters, include one uppercase, one lowercase, and one number/i);
    expect(bcrypt.hash).not.toHaveBeenCalled();
  });
});