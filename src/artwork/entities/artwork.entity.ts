/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Exhibition } from '../../exhibition/entities/exhibition.entity';
import { Museum } from '../../museums/entities/museum.entity';
import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Image } from '../../image/entities/image.entity';
import { Artist } from '../../artist/entities/artist.entity';

@Entity()
export class Artwork {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  year!: number;

  @Column()
  description!: string;

  @Column()
  type!: string;

  @Column()
  mainImage!: string;

  @ManyToOne(() => Museum, (museum: Museum) => museum.artworks)
  museum!: Museum;

  @ManyToOne(() => Exhibition, (exhibition: Exhibition) => exhibition.artworks)
  exhibition!: Exhibition;

  @OneToMany(() => Image, (image: Image) => image.artwork)
  images!: Image[];

  @ManyToOne(() => Artist, (artist: Artist) => artist.artworks)
  artist!: Artist;
}
