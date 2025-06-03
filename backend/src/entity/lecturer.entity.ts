import { Entity, ManyToMany, CreateDateColumn, OneToMany } from "typeorm";
import { User } from "./user.entity";
import { Course } from './course.entity';
import { Comment } from "./comment.entity";

@Entity()
export class Lecturer extends User {
  @CreateDateColumn()
  createdAt: Date;

  @ManyToMany(() => Course, course => course.lecturers)
  courses: Course[];

  @OneToMany(() => Comment, comment => comment.lecturer)
  comments: Comment[];
  
}