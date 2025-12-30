import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.usersService.findOne(Number(id));
  }

  @Post('login')
  login(@Body() body: any) {
    return this.usersService.login(body.email, body.password);
  }

  @Post()
  create(@Body() body: any) {
    return this.usersService.create(body);
  }

  @Get()
  getAll() {
    return this.usersService.findAll();
  }
}