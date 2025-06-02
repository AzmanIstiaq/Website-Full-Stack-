import { Entity, ManyToMany } from "typeorm";
import { User } from "./user.entity";
import { Course } from './course.entity';

@Entity()
export class Lecturer extends User {
  @ManyToMany(() => Course, course => course.lecturers)
  courses: Course[];
  
}