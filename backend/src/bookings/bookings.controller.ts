import { Controller, Get, Post, Body, Param, Delete, Patch } from '@nestjs/common'; // Add Patch
import { BookingsService } from './bookings.service';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Body() bookingData: any) {
    return this.bookingsService.create(bookingData);
  }

  @Get()
  findAll() {
    return this.bookingsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingsService.findOne(+id);
  }

  // ADD THIS PATCH ENDPOINT
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: any) {
    return this.bookingsService.update(+id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bookingsService.remove(+id);
  }
}