import { Entity, OneToMany, CreateDateColumn } from "typeorm";
import { User } from "./user.entity";
import { Application } from "./application.entity";

@Entity()
export class Applicant extends User {
    @CreateDateColumn()
    createdAt: Date;
    
    @OneToMany(() => Application, (application) => application.applicant)
    applications: Application[];
}