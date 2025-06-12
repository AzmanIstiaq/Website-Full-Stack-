import "reflect-metadata";
import { DataSource } from "typeorm";
import { Application } from "./entities/application.entity";
import { Lecturer } from "./entities/lecturer.entity";
import { Course } from "./entities/course.entity";
import { Applicant } from "./entities/applicant.entity";
import { User } from "./entities/user.entity";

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
  entities: [Lecturer, User, Course, Application, Applicant],
  migrations: [],
  subscribers: [],
});