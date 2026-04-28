import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
//import { CreateMuseumDto } from './dto/create-museum.dto';
//import { UpdateMuseumDto } from './dto/update-museum.dto';
import { Museum } from './entities/museum.entity';
import {
  BusinessError,
  BusinessLogicException,
} from '../shared/errors/business-errors';

@Injectable()
export class MuseumsService {
  constructor(
    @InjectRepository(Museum)
    private readonly museumRepository: Repository<Museum>,
  ) {}

  async findAll(
    city?: string,
    name?: string,
    foundedBefore?: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: Museum[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const query = this.museumRepository
      .createQueryBuilder('museum')
      .leftJoinAndSelect('museum.artworks', 'artwork')
      .leftJoinAndSelect('museum.exhibitions', 'exhibition');

    if (city) {
      query.andWhere('LOWER(museum.city) LIKE LOWER(:city)', {
        city: `%${city}%`,
      });
    }

    if (name) {
      query.andWhere('LOWER(museum.name) LIKE LOWER(:name)', {
        name: `%${name}%`,
      });
    }

    if (foundedBefore) {
      query.andWhere('museum.foundedYear < :foundedBefore', {
        foundedBefore,
      });
    }

    const total = await query.getCount();

    query.skip((page - 1) * limit).take(limit);

    const data = await query.getMany();

    return {
      data,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  // create(createMuseumDto: CreateMuseumDto) {
  //   return 'This action adds a new museum';
  // }

  async findOne(id: string): Promise<Museum> {
    const museum = await this.museumRepository.findOne({
      where: { id },
      relations: ['artworks', 'exhibitions'],
    });
    if (!museum) {
      throw new BusinessLogicException(
        'The museum with the given id was not found',
        BusinessError.NOT_FOUND,
      );
    }

    return museum;
  }

  async create(museum: Museum): Promise<Museum> {
    return await this.museumRepository.save(museum);
  }

  async update(id: string, museum: Museum): Promise<Museum> {
    const persistedMuseum = await this.museumRepository.findOne({
      where: { id },
    });
    if (!persistedMuseum)
      throw new BusinessLogicException(
        'The museum with the given id was not found',
        BusinessError.NOT_FOUND,
      );

    return await this.museumRepository.save({ ...persistedMuseum, ...museum });
  }

  async delete(id: string) {
    const museum = await this.museumRepository.findOne({
      where: { id },
    });
    if (!museum)
      throw new BusinessLogicException(
        'The museum with the given id was not found',
        BusinessError.NOT_FOUND,
      );

    await this.museumRepository.remove(museum);
  }
}
