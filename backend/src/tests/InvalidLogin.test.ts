import request from "supertest";
import app from "../app";
import { AppDataSource } from "../data-source";
import bcrypt from "bcrypt";

//This test simulates attempting to login with wrong userdata

// Mock database
jest.mock("../data-source", () => ({
  AppDataSource: {
    getRepository: jest.fn(),
  },
}));

jest.mock("bcrypt", () => ({
  compare: jest.fn(),
}));

describe("POST /api/login with wrong user data", () => {
  it("should return 401 for invalid login", async () => {
    // Mock find user
    const mockFindOne = jest.fn().mockResolvedValue({
      userName: "testuser",
      password: "hashedpassword",
    });

    (AppDataSource.getRepository as jest.Mock).mockReturnValue({
      findOne: mockFindOne,
    });

    // mocks hash compare as false
    (bcrypt.compare as jest.Mock).mockResolvedValue(false);

    const response = await request(app)
      .post("/api/login")
      .send({
        userName: "testuser",
        password: "wrongpassword",
        userType: "Applicant",
      });

    expect(response.status).toBe(401); // 401 error return
    expect(response.body).toEqual({ message: "Username and/or Password incorrect" });
  });
});