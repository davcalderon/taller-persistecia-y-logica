import { Test, TestingModule } from '@nestjs/testing';
import { MuseumsService } from './museums.service';
import { Museum } from './entities/museum.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TypeOrmTestingConfig } from '../shared/testing-utils/typeorm-testing-config';
import { Repository } from 'typeorm';
import { faker } from '@faker-js/faker';

describe('MuseumsService', () => {
  let service: MuseumsService;
  let repository: Repository<Museum>;
  let museumsList: Museum[];

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [...TypeOrmTestingConfig()],
      providers: [MuseumsService],
    }).compile();

    service = module.get<MuseumsService>(MuseumsService);
    repository = module.get<Repository<Museum>>(getRepositoryToken(Museum));

    await seedDatabase();
  });

  const seedDatabase = async () => {
    await repository.clear();
    museumsList = [];

    // Museos en Bogotá con años variados
    for (let i = 0; i < 8; i++) {
      const museum = await repository.save({
        name: `Museo Bogota ${i}`,
        description: faker.lorem.sentence(),
        address: faker.location.streetAddress(),
        city: 'Bogota',
        image: faker.image.url(),
        foundedYear: 1850 + i * 10, // 1850, 1860, 1870...
      });
      museumsList.push(museum);
    }

    // Museos en Medellín
    for (let i = 0; i < 7; i++) {
      const museum = await repository.save({
        name: `Museo Medellin ${i}`,
        description: faker.lorem.sentence(),
        address: faker.location.streetAddress(),
        city: 'Medellin',
        image: faker.image.url(),
        foundedYear: 1900 + i * 10, // 1900, 1910, 1920...
      });
      museumsList.push(museum);
    }

    // Museos que tenga oro en el nombre
    for (let i = 0; i < 5; i++) {
      const museum = await repository.save({
        name: `Museo del Oro ${i}`,
        description: faker.lorem.sentence(),
        address: faker.location.streetAddress(),
        city: 'Cali',
        image: faker.image.url(),
        foundedYear: 1950 + i * 5,
      });
      museumsList.push(museum);
    }
  };

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  //findAll sin filtros
  it('findAll should return all museums with default pagination', async () => {
    const result = await service.findAll();
    expect(result.data).not.toBeNull();
    expect(result.data.length).toBe(10);
    expect(result.total).toBe(20);
    expect(result.page).toBe(1);
    expect(result.totalPages).toBe(2);
  });

  // filtro por ciudad
  it('findAll should return only museums from Bogota', async () => {
    const result = await service.findAll('Bogotá');
    expect(result.data.length).toBeGreaterThan(0);
    result.data.forEach((m) => {
      expect(m.city.toLowerCase()).toContain('bogotá'.toLowerCase());
    });
  });

  // filtro por name
  it('findAll should return museums containing "Oro" in name', async () => {
    const result = await service.findAll(undefined, 'Oro', undefined, 1, 10);
    expect(result.data.length).toBe(5);
    result.data.forEach((m) => {
      expect(m.name.toLowerCase()).toContain('oro');
    });
  });

  // filtro foundedBefore
  it('findAll should return museums founded before 1900', async () => {
    const result = await service.findAll(undefined, undefined, 1900, 1, 20);
    expect(result.data.length).toBe(8); // solo los de Bogotá 1850-1920, solo los < 1900
    result.data.forEach((m) => {
      expect(m.foundedYear).toBeLessThan(1900);
    });
  });

  // filtros comb
  it('findAll should combine city and foundedBefore filters', async () => {
    const result = await service.findAll('Bogota', undefined, 1900, 1, 20);
    result.data.forEach((m) => {
      expect(m.city.toLowerCase()).toContain('bogota'.toLowerCase());
      expect(m.foundedYear).toBeLessThan(1900);
    });
  });

  // pag
  it('findAll page 2 should return remaining museums', async () => {
    const result = await service.findAll(
      undefined,
      undefined,
      undefined,
      2,
      10,
    );
    expect(result.page).toBe(2);
    expect(result.data.length).toBe(10);
  });

  it('findAll with custom limit should respect limit', async () => {
    const result = await service.findAll(undefined, undefined, undefined, 1, 5);
    expect(result.data.length).toBe(5);
    expect(result.totalPages).toBe(4); // 20 / 5
  });

  // por defecto
  it('findAll should use default page=1 and limit=10 when not provided', async () => {
    const result = await service.findAll();
    expect(result.page).toBe(1);
    expect(result.data.length).toBeLessThanOrEqual(10);
  });

  // findOne
  it('findOne should return a museum by id', async () => {
    const first = museumsList[0];
    const result = await service.findOne(first.id);
    expect(result).not.toBeNull();
    expect(result.id).toBe(first.id);
  });

  it('findOne should throw exception for invalid id', async () => {
    await expect(
      service.findOne('00000000-0000-0000-0000-000000000000'),
    ).rejects.toHaveProperty(
      'message',
      'The museum with the given id was not found',
    );
  });
});
