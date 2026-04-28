/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MuseumsModule } from './museums/museums.module';
import { ExhibitionModule } from './exhibition/exhibition.module';
import { ArtworkModule } from './artwork/artwork.module';
import { ArtistModule } from './artist/artist.module';
import { SponsorModule } from './sponsor/sponsor.module';
import { ImageModule } from './image/image.module';
import { MovementModule } from './movement/movement.module';
import { Artist } from './artist/entities/artist.entity';
import { Artwork } from './artwork/entities/artwork.entity';
import { Exhibition } from './exhibition/entities/exhibition.entity';
import { Image } from './image/entities/image.entity';
import { Movement } from './movement/entities/movement.entity';
import { Museum } from './museums/entities/museum.entity';
import { Sponsor } from './sponsor/entities/sponsor.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    MuseumsModule,
    ExhibitionModule,
    ArtworkModule,
    ArtistModule,
    SponsorModule,
    ImageModule,
    MovementModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1234',
      database: 'museums',
      entities: [Artist, Artwork, Exhibition, Image, Movement, Museum, Sponsor],
      dropSchema: false,
      synchronize: true,
      logging: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
