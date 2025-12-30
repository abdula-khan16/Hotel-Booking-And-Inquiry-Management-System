import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './entities/booking.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingsRepository: Repository<Booking>,
  ) {}

  // Add this update method if missing
  async update(id: number, bookingData: any): Promise<any> {
    const booking = await this.bookingsRepository.findOne({ where: { id } });
    if (!booking) {
      return null;
    }
    
    // Update only the fields that are provided
    Object.assign(booking, bookingData);
    
    return await this.bookingsRepository.save(booking);
  }

  // Your other methods...
  async create(bookingData: any): Promise<any> {
    const booking = this.bookingsRepository.create(bookingData);
    return await this.bookingsRepository.save(booking);
  }

  async findAll(): Promise<any> {
    return await this.bookingsRepository.find();
  }

  async findOne(id: number): Promise<any> {
    return await this.bookingsRepository.findOne({ where: { id } });
  }

  async remove(id: number): Promise<any> {
    const booking = await this.bookingsRepository.findOne({ where: { id } });
    if (!booking) {
      return false;
    }
    
    await this.bookingsRepository.remove(booking);
    return true;
  }
}