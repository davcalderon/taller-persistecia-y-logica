/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Artwork } from '../../artwork/entities/artwork.entity';
import { Movement } from '../../movement/entities/movement.entity';
import {
  Column,
  Entity,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Artist {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  birthplace!: string;

  @Column()
  birthdate!: Date;

  @Column()
  image!: string;

  @OneToMany(() => Artwork, (artwork) => artwork.artist)
  artworks!: Artwork[];

  @ManyToMany(() => Movement, (movement) => movement.artists)
  movements!: Movement[];
}
