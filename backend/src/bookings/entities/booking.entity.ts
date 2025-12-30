import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  phone: string;

  @Column()
  email: string;

  @Column()
  checkIn: string; // Or use Date type: @Column({ type: 'date' })

  @Column()
  checkOut: string;

  @Column()
  guests: string;

  @Column()
  roomType: string;

  @Column('text')
  message: string;


  @CreateDateColumn()
  createdAt: Date;

  @Column({ default: 'pending' })
  status: string; // pending, confirmed, cancelled
}