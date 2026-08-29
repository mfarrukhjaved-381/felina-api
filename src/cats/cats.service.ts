import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Cat } from './interfaces/cat.interface';

@Injectable()
export class CatsService {
  private readonly cats: Cat[] = [];

  create(createCatDto: CreateCatDto): Cat {
    const newCat: Cat = {
      id: Math.random().toString(36).substring(2, 9),
      ...createCatDto,
    };
    this.cats.push(newCat);
    return newCat;
  }

  findAll(breed?: string, age?: number): Cat[] {
    let results = this.cats;
    if (breed) {
      results = results.filter((cat) =>
        cat.breed.toLowerCase().includes(breed.toLowerCase()),
      );
    }
    if (age !== undefined && age !== null && !isNaN(age)) {
      results = results.filter((cat) => cat.age === Number(age));
    }
    return results;
  }

  findOne(id: string): Cat {
    const cat = this.cats.find((c) => c.id === id);
    if (!cat) {
      throw new NotFoundException(`Cat with ID "${id}" not found`);
    }
    return cat;
  }

  update(id: string, updateCatDto: UpdateCatDto): Cat {
    const cat = this.findOne(id);
    const updatedCat = { ...cat, ...updateCatDto };
    const index = this.cats.findIndex((c) => c.id === id);
    this.cats[index] = updatedCat;
    return updatedCat;
  }

  remove(id: string): void {
    const index = this.cats.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Cat with ID "${id}" not found`);
    }
    this.cats.splice(index, 1);
  }
}
