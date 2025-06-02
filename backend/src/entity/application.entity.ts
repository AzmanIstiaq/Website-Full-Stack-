import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, Unique, CreateDateColumn } from "typeorm";
import { Applicant } from "./applicant.entity";
import { Course } from "./course.entity";
import { Comment } from "./comment.entity";

export type PositionType = "Tutor" | "Lab Assistant";
export type AvailabilityType = "Full Time" | "Part Time";

@Unique(["applicant", "course"])
@Entity()
export class Application {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Applicant, applicant => applicant.applications)
    applicant: Applicant;

    @ManyToOne(() => Course, course => course.applications)
    course: Course;

    @Column({ type: "enum", enum: ["Tutor", "Lab Assistant"] })
    position: "Tutor" | "Lab Assistant";

    @Column({ type: "enum", enum: ["Full Time", "Part Time"] })
    availability: "Full Time" | "Part Time";

    @Column("text")
    workExperience: string;

    @Column("text")
    skills: string;

    @Column("text")
    academicCredentials: string;

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => Comment, comment => comment.application)
    comments: Comment[];
}