"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const Application_1 = require("./entities/Application");
const Admin_1 = require("./entities/Admin");
const Lecturer_1 = require("./entities/Lecturer");
const Candidate_1 = require("./entities/Candidate");
const Course_1 = require("./entities/Course");
const Applicant_1 = require("./entities/Applicant");
// this code is modeled using week8/activity1 Lab resource 'data-source.ts'
exports.AppDataSource = new typeorm_1.DataSource({
    type: "mysql",
    host: "209.38.26.237",
    port: 3306,
    username: "S3755066",
    password: "S3755066",
    database: "S3755066",
    synchronize: false,
    logging: true,
    entities: [Admin_1.Admin, Lecturer_1.Lecturer, Candidate_1.Candidate, Course_1.Course, Application_1.Application, Applicant_1.Applicant],
    migrations: [],
    subscribers: [],
});
