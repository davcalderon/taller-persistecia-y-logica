/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */

import { Artwork } from '../../artwork/entities/artwork.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Exhibition } from '../../exhibition/entities/exhibition.entity';

@Entity()
export class Museum {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  description!: string;

  @Column()
  address!: string;

  @Column()
  city!: string;

  @Column()
  image!: string;

  @Column({ type: 'int', nullable: true })
  foundedYear!: number;

  @OneToMany(() => Exhibition, (exhibition) => exhibition.museum)
  exhibitions!: Exhibition[];

  @OneToMany(() => Artwork, (artwork) => artwork.museum)
  artworks!: Artwork[];
}
