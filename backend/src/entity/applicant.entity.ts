import { Entity, OneToMany, CreateDateColumn } from "typeorm";
import { User } from "./user.entity";
import { Application } from "./application.entity";

// tabling modeled using week8/activity1 Lab resource 'User.ts'

@Entity()
export class Applicant extends User { // https://orkhan.gitbook.io/typeorm/docs/entity-inheritance
    @CreateDateColumn()
    createdAt: Date;
    
    @OneToMany(() => Application, (application) => application.applicant)
    applications: Application[];
}