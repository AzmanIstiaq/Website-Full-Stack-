import { Entity, OneToMany, Column } from "typeorm";
import { User } from "./user.entity";
import { Application } from "./application.entity";

// tabling modeled using week8/activity1 Lab resource 'User.ts'

@Entity()
export class Applicant extends User { // https://orkhan.gitbook.io/typeorm/docs/entity-inheritance
    
    @OneToMany(() => Application, (application) => application.applicant)
    applications: Application[];

    @Column({ default: false })
    blocked: boolean;

}