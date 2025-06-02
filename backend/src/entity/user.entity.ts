import { PrimaryGeneratedColumn, Column, BaseEntity } from "typeorm";


export abstract class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  userName: string;

  @Column()
  Password: string;

}
