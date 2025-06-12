import express from "express";
import request from "supertest";
import { ApplicantController } from "../controller/ApplicantController";
import { AppDataSource } from "../data-source";
import bcrypt from "bcrypt";

// This test should return a message of "Invalid email format" with invalid input data.

jest.mock("../data-source", () => {
  const actual = jest.requireActual("../data-source");
  return {
    ...actual,
    AppDataSource: {
      ...actual.AppDataSource,
      getRepository: jest.fn(),    // wont be called, invalid email should trip first
    },
  };
});

jest.mock("bcrypt", () => ({
  hash: jest.fn(),           
}));



describe("POST /api/applicants – invalid e-mail", () => {
  it("should return 400 if e-mail format is invalid", async () => {
    // wont be called, invalid email should trip first
    (AppDataSource.getRepository as jest.Mock).mockImplementation(() => ({
      create: jest.fn(),
      save: jest.fn(),
    }));

    // initialise express
    const app = express();
    app.use(express.json());
    // load ApplicantController for test
    const controller = new ApplicantController();
    app.post("/api/applicants", async (req, res) => {
      await controller.create(req, res);
    });

    const res = await request(app).post("/api/applicants").send({
      firstName: "Dean",
      lastName:  "Jones",
      email:     "notanemail",  // invalid email format
      userName:  "bobjones",
      password:  "Password123",
    });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Invalid email format/i);

    // error should return before bcrypt would be called.
    expect(bcrypt.hash).not.toHaveBeenCalled();
  });
});