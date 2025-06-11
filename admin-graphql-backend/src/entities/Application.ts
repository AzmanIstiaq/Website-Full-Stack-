import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Course } from "./Course";
import { Applicant } from "./Applicant";

@Entity()
export class Application {
  @PrimaryGeneratedColumn()
  applicationID: number;

  @Column()
  position: string;

  @Column()
  availability: string;

  @Column("text")
  skills: string;

  @Column("text")
  academicCredentials: string;

  @Column("text")
  workExperience: string;

  @Column({ type: "datetime" })
  createdAt: Date;

  @ManyToOne(() => Course, (course) => course.applications)
  @JoinColumn({ name: "courseCourseID" })
  course: Course;

  @ManyToOne(() => Applicant, { eager: true })
  @JoinColumn({ name: "applicantUserID" })
  applicant: Applicant;
}
