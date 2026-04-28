/* eslint-disable prettier/prettier */
/* archivo src/shared/testing-utils/typeorm-testing-config.ts*/
import { TypeOrmModule } from '@nestjs/typeorm';
import { Artist } from '../../artist/entities/artist.entity';
import { Artwork } from '../../artwork/entities/artwork.entity';
import { Exhibition } from '../../exhibition/entities/exhibition.entity';
import { Image } from '../../image/entities/image.entity';
import { Movement} from '../../movement/entities/movement.entity';
import { Museum } from '../../museums/entities/museum.entity';
import { Sponsor } from '../../sponsor/entities/sponsor.entity';

export const TypeOrmTestingConfig = () => [
 TypeOrmModule.forRoot({
   type: 'sqlite',
   database: ':memory:',
   dropSchema: true,
   entities: [Artist, Artwork, Exhibition, Image, Movement, Museum, Sponsor],
   synchronize: true,
 }),
 TypeOrmModule.forFeature([Artist, Artwork, Exhibition, Image, Movement, Museum, Sponsor]),
];