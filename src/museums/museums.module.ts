import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Museum } from './entities/museum.entity';
import { MuseumsService } from './museums.service';
import { MuseumsController } from './museums.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Museum])],
  controllers: [MuseumsController],
  providers: [MuseumsService],
})
export class MuseumsModule {}