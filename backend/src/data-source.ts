import "reflect-metadata";
import { DataSource } from "typeorm";
import { Lecturer } from "./entity/lecturer.entity";
import { Applicant } from "./entity/applicant.entity";
import { Course } from "./entity/course.entity";
import { Application } from "./entity/application.entity";
import { Comment } from "./entity/comment.entity";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "209.38.26.237",
  port: 3306,
  username: "S3755066",
  password: "S3755066",
  database: "S3755066",
  synchronize: false,
  logging: true,
  entities: [Lecturer, Applicant, Course, Application, Comment],
  migrations: [],
  subscribers: [],
});