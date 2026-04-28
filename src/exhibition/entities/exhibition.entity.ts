/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Artwork } from '../../artwork/entities/artwork.entity';
import { Museum } from '../../museums/entities/museum.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Sponsor } from '../../sponsor/entities/sponsor.entity';

@Entity()
export class Exhibition {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  description!: string;

  @ManyToOne(() => Museum, (museum) => museum.exhibitions)
  museum!: Museum;

  @OneToMany(() => Artwork, (artwork) => artwork.exhibition)
  artworks!: Artwork[];

  @OneToOne(() => Sponsor, (sponsor) => sponsor.exhibition)
  @JoinColumn()
  sponsor!: Sponsor;
}
