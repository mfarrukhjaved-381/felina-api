import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Cat } from './interfaces/cat.interface';

@ApiTags('cats')
@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  @Post()
  @ApiOperation({ summary: 'Register a new cat in the system' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Cat successfully registered.',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid payload provided.',
  })
  create(@Body() createCatDto: CreateCatDto): Cat {
    return this.catsService.create(createCatDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Retrieve all cats, optionally filtered by breed and age',
  })
  @ApiQuery({
    name: 'breed',
    required: false,
    description: 'Filter by cat breed',
  })
  @ApiQuery({
    name: 'age',
    required: false,
    description: 'Filter by cat age',
    type: Number,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of cats retrieved successfully.',
  })
  findAll(@Query('breed') breed?: string, @Query('age') age?: number): Cat[] {
    return this.catsService.findAll(breed, age);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get details of a specific cat by ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Cat detail retrieved.' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Cat not found.' })
  findOne(@Param('id') id: string): Cat {
    return this.catsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update information of an existing cat' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Cat successfully updated.',
  })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Cat not found.' })
  update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto): Cat {
    return this.catsService.update(id, updateCatDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove a cat from the registry' })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Cat successfully removed.',
  })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Cat not found.' })
  remove(@Param('id') id: string): void {
    this.catsService.remove(id);
  }
}
