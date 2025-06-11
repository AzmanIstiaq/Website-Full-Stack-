import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Course } from "./Course";

@Entity()
export class Lecturer {
  @PrimaryGeneratedColumn()
  userID: number;

  @Column()
  email: string;

  @Column()
  name: string;

//   @OneToMany(() => Course, (course) => course.lecturer)
//   courses: Course[];
}