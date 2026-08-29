import { Test, TestingModule } from '@nestjs/testing';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';

describe('CatsService', () => {
  let service: CatsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CatsService],
    }).compile();

    service = module.get<CatsService>(CatsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create and retrieve cats', () => {
    const catDto: CreateCatDto = {
      name: 'Simba',
      age: 2,
      breed: 'Persian',
      vaccinated: true,
      ownerEmail: 'owner@example.com',
    };

    const created = service.create(catDto);
    expect(created.id).toBeDefined();
    expect(created.name).toBe(catDto.name);

    const all = service.findAll();
    expect(all.length).toBe(1);
    expect(all[0].name).toBe('Simba');
  });
});
