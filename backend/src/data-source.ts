import "reflect-metadata";
import { DataSource } from "typeorm";
import { Lecturer } from "./entity/lecturer.entity";
import { Applicant } from "./entity/applicant.entity";
import { Course } from "./entity/course.entity";
import { Application } from "./entity/application.entity";
import { Comment } from "./entity/comment.entity";
import { User } from "./entity/user.entity";
import { Rating } from "./entity/rating.entity";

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
  entities: [User, Lecturer, Applicant, Course, Application, Comment, Rating],
  migrations: [],
  subscribers: [],
});