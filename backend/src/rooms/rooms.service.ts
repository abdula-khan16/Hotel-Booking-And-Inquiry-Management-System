import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './entities/room.entity';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private roomsRepository: Repository<Room>,
  ) {}

  // Simple methods without strict types
  create(roomData) {
    const room = this.roomsRepository.create(roomData);
    return this.roomsRepository.save(room);
  }

  findAll() {
    return this.roomsRepository.find();
  }

  findOne(id) {
    return this.roomsRepository.findOne({ where: { id } });
  }

  update(id, roomData) {
    return this.roomsRepository.findOne({ where: { id } }).then(room => {
      if (!room) return null;
      Object.assign(room, roomData);
      return this.roomsRepository.save(room);
    });
  }

  remove(id) {
    return this.roomsRepository.findOne({ where: { id } }).then(room => {
      if (!room) return false;
      return this.roomsRepository.remove(room).then(() => true);
    });
  }
}