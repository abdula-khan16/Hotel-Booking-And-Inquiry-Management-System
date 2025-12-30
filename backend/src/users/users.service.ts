import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Simple: Return any type
  async findOne(id: number): Promise<any> {
    return await this.usersRepository.findOne({ where: { id } });
  }

  // Simple login
  async login(email: string, password: string): Promise<string> {
    const user = await this.usersRepository.findOne({ 
      where: { email, password } 
    });
    
    return user ? "Login successful" : "Invalid email or password";
  }

  // Simple create
  async create(userData: any): Promise<any> {
    const newUser = this.usersRepository.create(userData);
    return await this.usersRepository.save(newUser);
  }

  // Simple get all
  async findAll(): Promise<any> {
    return await this.usersRepository.find();
  }
}