import { PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

export type UserType = "Lecturer" | "Applicant";

// tabling modeled using week8/activity1 Lab resource 'User.ts'

export abstract class User { // https://orkhan.gitbook.io/typeorm/docs/entity-inheritance
  @PrimaryGeneratedColumn()
  userID: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  userName: string;

  @Column()
  password: string;

  @Column({ type: "enum", enum: ["Lecturer", "Applicant"] })
  userType: UserType;

  @CreateDateColumn()
  createdAt: Date;
}
