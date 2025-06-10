import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, Unique, CreateDateColumn } from "typeorm";
import { Applicant } from "./applicant.entity";
import { Course } from "./course.entity";
import { Comment } from "./comment.entity";
import { Rating } from "./rating.entity";

export type PositionType = "Tutor" | "Lab Assistant";
export type AvailabilityType = "Full Time" | "Part Time";

@Unique(["applicant", "course"]) // applicants can only apply for a course once
@Entity()
export class Application {
    @PrimaryGeneratedColumn()
    applicationID: number;

    @ManyToOne(() => Applicant, applicant => applicant.applications, { nullable: false })
    applicant: Applicant;

    @ManyToOne(() => Course, course => course.applications, { nullable: false })
    course: Course;

    @Column({ type: "enum", enum: ["Tutor", "Lab Assistant"] })
    position: PositionType;

    @Column({ type: "enum", enum: ["Full Time", "Part Time"] })
    availability: AvailabilityType;

    @Column("text")
    workExperience: string;

    @Column("simple-array") // https://orkhan.gitbook.io/typeorm/docs/entities#simple-array-column-type
    skills: string[];

    @Column("text")
    academicCredentials: string;

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => Comment, comment => comment.application)
    comments: Comment[];

    @OneToMany(() => Rating, (rating) => rating.application)
    ratings: Rating[];
}
