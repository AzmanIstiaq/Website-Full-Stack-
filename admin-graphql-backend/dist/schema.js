"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = exports.typeDefs = void 0;
const graphql_tag_1 = require("graphql-tag");
const data_source_1 = require("./data-source");
const Lecturer_1 = require("./entities/Lecturer");
const Course_1 = require("./entities/Course");
const Candidate_1 = require("./entities/Candidate");
const Application_1 = require("./entities/Application");
exports.typeDefs = (0, graphql_tag_1.gql) `
  type Applicant {
    userID: ID!
    firstName: String!
    lastName: String!
    email: String!
  }

  type Application {
    applicationID: ID!
    applicant: Applicant!
    course: Course
    position: String
    availability: String
    skills: String
    academicCredentials: String
    workExperience: String
    createdAt: String
  }

  type Admin {
    id: ID!
    username: String!
  }

  type Lecturer {
    id: ID!
    name: String!
    email: String!
  }

  type Candidate {
    id: ID!
    name: String!
    blocked: Boolean!
  }

  type Course {
    courseID: ID!
    courseCode: String!
    courseName: String!
    semesterYear: String!
    lecturer: Lecturer
    candidates: [Candidate]
  }

  type Query {
    selectedCandidatesByCourse(courseId: ID!): [Candidate]
    candidatesInMoreThanThreeCourses: [Candidate]
    unselectedCandidates: [Candidate]
    filterApplications(
      name: String
      sessionType: String
      availability: String
      skill: String
    ): [Application]
  }

  type Mutation {
    login(username: String!, password: String!): String
    assignLecturer(courseId: ID!, lecturerId: ID!): Course
    addCourse(courseCode: String!, courseName: String!, semesterYear: String!): Course
    deleteCourse(id: ID!): Boolean
    blockCandidate(candidateId: ID!): Boolean
    unblockCandidate(candidateId: ID!): Boolean
  }
`;
exports.resolvers = {
    Query: {
        selectedCandidatesByCourse: async (_, { courseId }) => {
            const course = await data_source_1.AppDataSource.getRepository(Course_1.Course).findOne({
                where: { courseID: courseId },
                relations: ["candidates"],
            });
            return course?.candidates || [];
        },
        candidatesInMoreThanThreeCourses: async () => {
            return await data_source_1.AppDataSource.getRepository(Candidate_1.Candidate)
                .createQueryBuilder("candidate")
                .leftJoin("candidate.courses", "course")
                .groupBy("candidate.id")
                .having("COUNT(course.courseID) > 3")
                .getMany();
        },
        unselectedCandidates: async () => {
            return await data_source_1.AppDataSource.getRepository(Candidate_1.Candidate)
                .createQueryBuilder("candidate")
                .leftJoin("candidate.courses", "course")
                .where("course.courseID IS NULL")
                .getMany();
        },
        filterApplications: async (_, { name, sessionType, availability, skill }) => {
            const qb = data_source_1.AppDataSource.getRepository(Application_1.Application).createQueryBuilder("app")
                .leftJoinAndSelect("app.applicant", "applicant")
                .leftJoinAndSelect("app.course", "course");
            if (name) {
                qb.andWhere("applicant.firstName LIKE :name OR applicant.lastName LIKE :name", {
                    name: `%${name}%`,
                });
            }
            if (sessionType) {
                qb.andWhere("app.position LIKE :sessionType", { sessionType: `%${sessionType}%` });
            }
            if (availability) {
                qb.andWhere("app.availability LIKE :availability", { availability: `%${availability}%` });
            }
            if (skill) {
                qb.andWhere("app.skills LIKE :skill", { skill: `%${skill}%` });
            }
            const results = await qb.getMany();
            return results.filter(app => app.applicant !== null); // Skip null applicants
        },
    },
    Mutation: {
        login: async (_, { username, password }) => {
            if (username === "admin" && password === "admin") {
                return "admin-login-success";
            }
            throw new Error("Invalid credentials");
        },
        addCourse: async (_, { courseCode, courseName, semesterYear }) => {
            const courseRepo = data_source_1.AppDataSource.getRepository(Course_1.Course);
            const course = courseRepo.create({ courseCode, courseName, semesterYear });
            return await courseRepo.save(course);
        },
        deleteCourse: async (_, { id }) => {
            const result = await data_source_1.AppDataSource.getRepository(Course_1.Course).delete(id);
            return result.affected === 1;
        },
        assignLecturer: async (_, { courseId, lecturerId }) => {
            const courseRepo = data_source_1.AppDataSource.getRepository(Course_1.Course);
            const lecturerRepo = data_source_1.AppDataSource.getRepository(Lecturer_1.Lecturer);
            const course = await courseRepo.findOneBy({ courseID: courseId });
            const lecturer = await lecturerRepo.findOneBy({ userID: lecturerId });
            if (!course || !lecturer)
                throw new Error("Course or lecturer not found");
            course.lecturer = lecturer;
            return await courseRepo.save(course);
        },
        blockCandidate: async (_, { candidateId }) => {
            const repo = data_source_1.AppDataSource.getRepository(Candidate_1.Candidate);
            const candidate = await repo.findOneBy({ id: candidateId });
            if (!candidate)
                throw new Error("Candidate not found");
            candidate.blocked = true;
            await repo.save(candidate);
            return true;
        },
        unblockCandidate: async (_, { candidateId }) => {
            const repo = data_source_1.AppDataSource.getRepository(Candidate_1.Candidate);
            const candidate = await repo.findOneBy({ id: candidateId });
            if (!candidate)
                throw new Error("Candidate not found");
            candidate.blocked = false;
            await repo.save(candidate);
            return true;
        },
    },
};
