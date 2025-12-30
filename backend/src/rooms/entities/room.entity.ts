import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity('rooms')
export class Room {
  @PrimaryColumn()
  id: string;

  @Column()
  title: string;

  @Column()
  price: number;

  @Column()
  image: string;

  @Column()
  description: string;

  @Column('text') // For longer text
  fullDescription: string;

  @Column()
  size: number;

  @Column()
  maxGuests: number;

  @Column('simple-array') // Store array as comma-separated string
  amenities: string[];
}