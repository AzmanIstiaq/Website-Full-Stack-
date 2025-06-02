import { Entity, Column, PrimaryColumn, ManyToMany, JoinTable, OneToMany } from "typeorm";
import { Lecturer } from "./lecturer.entity";
import { Application } from "./application.entity";

@Entity()
export class Course {
    @PrimaryColumn()
    courseCode: string;

    @PrimaryColumn()
    semesterYear: string;

    @Column()
    courseName: string;

    @ManyToMany(() => Lecturer, lecturer => lecturer.courses)
    @JoinTable()
    lecturers: Lecturer[];

    @OneToMany(() => Application, application => application.course)
    applications: Application[];
}