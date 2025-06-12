import { gql } from "graphql-tag";
import { AppDataSource } from "./data-source";
import { Course } from "./entities/course.entity";
import { Lecturer } from "./entities/lecturer.entity";
import { Applicant } from "./entities/applicant.entity";
import { Application } from "./entities/application.entity";

export const typeDefs = gql`
  type Applicant {
    userID: ID!
    firstName: String!
    lastName: String!
    email: String!
  }

  type Course {
    courseID: ID!
    courseCode: String!
    courseName: String!
    semesterYear: String!
    lecturers: [Lecturer]
  }

  type Lecturer {
    userID: ID!
    name: String!
    email: String!
  }

  type Application {
    applicationID: ID!
    applicant: Applicant!
    course: Course
    position: String
    availability: String
    skills: [String]
    academicCredentials: String
    workExperience: String
    createdAt: String
  }

  type Query {
    filterApplications(
      name: String
      sessionType: String
      availability: String
      skill: String
    ): [Application]

    selectedCandidatesByCourse: [CourseWithSelectedCandidates!]!
    candidatesInMoreThanThreeCourses: [Applicant]
    unselectedCandidates: [Applicant]
  }

  type Mutation {
    login(username: String!, password: String!): String

    addCourse(courseCode: String!, courseName: String!, semesterYear: String!): Course
    deleteCourse(id: ID!): Boolean

    assignLecturer(courseID: ID!, lecturerUserID: ID!): Boolean

    blockCandidate(applicantUserID: ID!): Boolean
    unblockCandidate(applicantUserID: ID!): Boolean
  }
  

  type CourseWithSelectedCandidates {
    course: Course!
    selectedCandidates: [Applicant!]!
  }

`;


export const resolvers = {
  Query: {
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
        qb.andWhere("app.position LIKE :sessionType", {
          sessionType: `%${sessionType}%`,
        });
      }

      if (availability) {
        qb.andWhere("app.availability LIKE :availability", {
          availability: `%${availability}%`,
        });
      }

      if (skill) {
        qb.andWhere("app.skills LIKE :skill", {
          skill: `%${skill}%`,
        });
      }

      const results = await qb.getMany();
      return results.filter((app) => app.applicant !== null);
    },

    selectedCandidatesByCourse: async () => {
      const courseRepo = AppDataSource.getRepository(Course);
      const applicationRepo = AppDataSource.getRepository(Application);

      const courses = await courseRepo.find();
      const results = [];

      for (const course of courses) {
        const applications = await applicationRepo.find({
          where: { course: { courseID: course.courseID } },
          relations: ["applicant"],
        });

        const selectedCandidates = applications.map(app => app.applicant);

        results.push({
          course,
          selectedCandidates,
        });
      }
      return results;
    },

    candidatesInMoreThanThreeCourses: async () => {
      const result = await AppDataSource
        .getRepository(Application)
        .createQueryBuilder("app")
        .select("app.applicantUserID", "userID")
        .addSelect("COUNT(DISTINCT app.courseCourseID)", "courseCount")
        .groupBy("app.applicantUserID")
        .having("COUNT(DISTINCT app.courseCourseID) > 3")
        .getRawMany();

      const userIDs = result.map((r) => r.userID);
      return AppDataSource.getRepository(Applicant).findByIds(userIDs);
    },

    unselectedCandidates: async () => {
      const all = await AppDataSource.getRepository(Applicant).find();
      const selected = await AppDataSource
        .getRepository(Application)
        .createQueryBuilder("app")
        .select("DISTINCT app.applicantUserID", "userID")
        .getRawMany();

      const selectedIDs = selected.map((r) => r.userID);
      return all.filter((a) => !selectedIDs.includes(a.userID));
    },
  },

  Mutation: {
    login: async (_: any, { username, password }: any) => {
  try {
    if (username === "admin" && password === "admin") {
      return "admin-login-success";
    }
    throw new Error("Invalid credentials");
  } catch (error) {
    console.error("Login Error:", error);
    throw error;
  }
    },

    addCourse: async (_: any, { courseCode, courseName, semesterYear }: any) => {
      const repo = AppDataSource.getRepository(Course);
      const course = repo.create({ courseCode, courseName, semesterYear });
      return await repo.save(course);
    },

    deleteCourse: async (_: any, { id }: any) => {
      const result = await AppDataSource.getRepository(Course).delete(id);
      return result.affected === 1;
    },

    assignLecturer: async (_: any, { courseID, lecturerUserID }: any) => {
      const courseRepo = AppDataSource.getRepository(Course);
      const lecturerRepo = AppDataSource.getRepository(Lecturer);

      const course = await courseRepo.findOne({ where: { courseID }, relations: ["lecturers"] });
      const lecturer = await lecturerRepo.findOneBy({ userID: lecturerUserID });
      if (!course || !lecturer) return false;

      if (!course.lecturers) course.lecturers = [];
      course.lecturers.push(lecturer);
      await courseRepo.save(course);
      return true;
    },

    blockCandidate: async (_: any, { applicantUserID }: any) => {
      const applicant = await AppDataSource.getRepository(Applicant).findOneBy({ userID: applicantUserID });
      if (!applicant) throw new Error("Applicant not found");
      applicant.blocked = true;
      await AppDataSource.getRepository(Applicant).save(applicant);
      return true;
    },

    unblockCandidate: async (_: any, { applicantUserID }: any) => {
      const applicant = await AppDataSource.getRepository(Applicant).findOneBy({ userID: applicantUserID });
      if (!applicant) throw new Error("Applicant not found");
      applicant.blocked = false;
      await AppDataSource.getRepository(Applicant).save(applicant);
      return true;
    },
  },
};
