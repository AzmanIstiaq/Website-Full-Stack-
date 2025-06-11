import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToMany,
  JoinTable,
  ManyToOne,
  JoinColumn
} from "typeorm";
import { Candidate } from "./Candidate";
import { Application } from "./Application";
import { Lecturer } from "./Lecturer";

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  courseID: number;

  @Column()
  courseCode: string;

  @Column()
  courseName: string;

  @Column()
  semesterYear: string;

  @ManyToMany(() => Candidate, (candidate) => candidate.courses)
  @JoinTable()
  candidates: Candidate[];

  @OneToMany(() => Application, (application) => application.course)
  applications: Application[];
}
