import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entity/user.entity";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "209.38.26.237",
  port: 3306,
  username: "S3755066",
  password: "S3755066",
  database: "S3755066",
  synchronize: false,
  logging: true,
  entities: [User],
  migrations: [],
  subscribers: [],
});