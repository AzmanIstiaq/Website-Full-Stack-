import { Entity, ManyToMany, CreateDateColumn, OneToMany } from "typeorm";
import { User } from "./user.entity";
import { Course } from './course.entity';
import { Comment } from "./comment.entity";

// tabling modeled using week8/activity1 Lab resource 'User.ts'

@Entity()
export class Lecturer extends User { // https://orkhan.gitbook.io/typeorm/docs/entity-inheritance

  @ManyToMany(() => Course, course => course.lecturers) // rmit assignment discussion board
  courses: Course[];

  @OneToMany(() => Comment, comment => comment.lecturer)
  comments: Comment[];


  
}