import "reflect-metadata";
import { DataSource } from "typeorm";
import { Application } from "./entities/Application";
import { Admin } from "./entities/Admin";
import { Lecturer } from "./entities/Lecturer";
import { Candidate } from "./entities/Candidate";
import { Course } from "./entities/Course";
import { Applicant } from "./entities/Applicant";

// this code is modeled using week8/activity1 Lab resource 'data-source.ts'

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "209.38.26.237",
  port: 3306,
  username: "S3755066",
  password: "S3755066",
  database: "S3755066",
  synchronize: false,
  logging: true,
  entities: [Admin, Lecturer, Candidate, Course, Application, Applicant],
  migrations: [],
  subscribers: [],
});