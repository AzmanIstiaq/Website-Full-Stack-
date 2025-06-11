import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
} from "typeorm";
import { Course } from "./Course";

@Entity()
export class Candidate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ default: false })
  blocked: boolean;

  @ManyToMany(() => Course, (course) => course.candidates)
  courses: Course[];
}