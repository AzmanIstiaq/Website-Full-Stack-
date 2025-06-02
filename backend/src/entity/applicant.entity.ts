import { Entity, OneToMany } from "typeorm";
import { User } from "./user.entity";
import { Application } from "./application.entity";

@Entity()
export class Applicant extends User {
    @OneToMany(() => Application, (application) => application.applicant)
    applications: Application[];
}