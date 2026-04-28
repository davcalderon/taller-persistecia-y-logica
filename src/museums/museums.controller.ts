/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { MuseumsService } from './museums.service';
import { CreateMuseumDto } from './dto/create-museum.dto';
import { UpdateMuseumDto } from './dto/update-museum.dto';

@Controller('museums')
export class MuseumsController {
  constructor(private readonly museumsService: MuseumsService) {}

  @Post()
  create(@Body() createMuseumDto: CreateMuseumDto) {
    return this.museumsService.create(createMuseumDto as any);
  }

  @Get()
  findAll(
    @Query('city') city?: string,
    @Query('name') name?: string,
    @Query('foundedBefore') foundedBefore?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.museumsService.findAll(
      city,
      name,
      foundedBefore ? parseInt(foundedBefore) : undefined,
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 10,
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.museumsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMuseumDto: UpdateMuseumDto) {
    return this.museumsService.update(id, updateMuseumDto as any);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.museumsService.delete(id);
  }
}