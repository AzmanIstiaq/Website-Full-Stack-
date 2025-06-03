import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from "typeorm";
import { Lecturer } from "./lecturer.entity";
import { Application } from "./application.entity";

// tabling modeled using week8/activity1 Lab resource 'User.ts'

@Entity()
export class Comment {
    @PrimaryGeneratedColumn()
    commentID: number;

    @Column("text")
    content: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => Lecturer, { nullable: false } )
    lecturer: Lecturer;

    @ManyToOne(() => Application, application => application.comments, { nullable: false })
    application: Application;
}