/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Artwork } from '../../artwork/entities/artwork.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Image {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  source!: string;

  @Column()
  altText!: string;

  @Column()
  height!: number;

  @Column()
  width!: number;

  @ManyToOne(() => Artwork, (artwork) => artwork.images)
  artwork!: Artwork;
}
