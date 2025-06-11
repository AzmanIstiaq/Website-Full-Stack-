import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Applicant {
  @PrimaryGeneratedColumn()
  userID: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  userName: string;

  @Column()
  password: string;

  @Column()
  userType: string;

  @Column({ type: "datetime" })
  createdAt: Date;
}