import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('users') // Table name in database
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phonenumber: string; // Now required (not nullable)

  @Column()
  password: string;
}