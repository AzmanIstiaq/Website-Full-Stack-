import { Entity, PrimaryGeneratedColumn, Column, Unique, ManyToMany, JoinTable, OneToMany } from "typeorm";
import { Lecturer } from "./lecturer.entity";
import { Application } from "./application.entity";

// tabling modeled using week8/activity1 Lab resource 'User.ts'

@Entity()
@Unique(["courseCode", "semesterYear"]) // courseCode and semesterYear combination must be unique
export class Course {
  @PrimaryGeneratedColumn()
  courseID: number;

  @Column()
  courseCode: string;

  @Column()
  semesterYear: string;

  @Column()
  courseName: string;

  @ManyToMany(() => Lecturer, lecturer => lecturer.courses)
  @JoinTable() // rmit assignment discussion board
  lecturers: Lecturer[];

  @OneToMany(() => Application, application => application.course)
  applications: Application[];
  
}