import { gql } from "graphql-tag";
import { AppDataSource } from "./data-source";
import { Admin } from "./entities/Admin";
import { Lecturer } from "./entities/Lecturer";
import { Course } from "./entities/Course";
import { Candidate } from "./entities/Candidate";
import { Application } from "./entities/Application";
import { Applicant } from "./entities/Applicant";

export const typeDefs = gql`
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

export const resolvers = {
  Query: {
    selectedCandidatesByCourse: async (_: any, { courseId }: any) => {
      const course = await AppDataSource.getRepository(Course).findOne({
        where: { courseID: courseId },
        relations: ["candidates"],
      });
      return course?.candidates || [];
    },

    candidatesInMoreThanThreeCourses: async () => {
      return await AppDataSource.getRepository(Candidate)
        .createQueryBuilder("candidate")
        .leftJoin("candidate.courses", "course")
        .groupBy("candidate.id")
        .having("COUNT(course.courseID) > 3")
        .getMany();
    },

    unselectedCandidates: async () => {
      return await AppDataSource.getRepository(Candidate)
        .createQueryBuilder("candidate")
        .leftJoin("candidate.courses", "course")
        .where("course.courseID IS NULL")
        .getMany();
    },

    filterApplications: async (_: any, { name, sessionType, availability, skill }: any) => {
      const qb = AppDataSource.getRepository(Application).createQueryBuilder("app")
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
    login: async (_: any, { username, password }: any) => {
      if (username === "admin" && password === "admin") {
        return "admin-login-success";
      }
      throw new Error("Invalid credentials");
    },

    addCourse: async (_: any, { courseCode, courseName, semesterYear }: any) => {
      const courseRepo = AppDataSource.getRepository(Course);
      const course = courseRepo.create({ courseCode, courseName, semesterYear });
      return await courseRepo.save(course);
    },

    deleteCourse: async (_: any, { id }: any) => {
      const result = await AppDataSource.getRepository(Course).delete(id);
      return result.affected === 1;
    },

    // assignLecturer: async (_: any, { courseId, lecturerId }: any) => {
    //   const courseRepo = AppDataSource.getRepository(Course);
    //   const lecturerRepo = AppDataSource.getRepository(Lecturer);
    //   const course = await courseRepo.findOneBy({ courseID: courseId });
    //   const lecturer = await lecturerRepo.findOneBy({ userID: lecturerId });
    //   if (!course || !lecturer) throw new Error("Course or lecturer not found");
    //   course.lecturer = lecturer;
    //   return await courseRepo.save(course);
    // },

    blockCandidate: async (_: any, { candidateId }: any) => {
      const repo = AppDataSource.getRepository(Candidate);
      const candidate = await repo.findOneBy({ id: candidateId });
      if (!candidate) throw new Error("Candidate not found");
      candidate.blocked = true;
      await repo.save(candidate);
      return true;
    },

    unblockCandidate: async (_: any, { candidateId }: any) => {
      const repo = AppDataSource.getRepository(Candidate);
      const candidate = await repo.findOneBy({ id: candidateId });
      if (!candidate) throw new Error("Candidate not found");
      candidate.blocked = false;
      await repo.save(candidate);
      return true;
    },
  },
};
