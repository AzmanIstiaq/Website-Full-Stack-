import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique} from "typeorm";
import { Application } from "./application.entity";
import { Lecturer } from "./lecturer.entity";

@Unique("UQ_application_lecturer", ["application", "lecturer"])
@Entity()
export class Rating {
  @PrimaryGeneratedColumn()
  id: number;
  
  @ManyToOne(() => Application, { nullable: false })
  @JoinColumn({ name: "applicationId" })
  application: Application;


  @ManyToOne(() => Lecturer, { nullable: false })
  @JoinColumn({ name: "lecturerId" })
  lecturer: Lecturer;

  @Column("int")
  rank: number;

  @Column("text", { nullable: true })
  comment: string;
}