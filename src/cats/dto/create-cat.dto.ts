import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsBoolean, IsEmail, Min, Max } from 'class-validator';

export class CreateCatDto {
  @ApiProperty({
    description: 'The name of the cat',
    example: 'Whiskers',
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    description: 'The age of the cat in years',
    example: 3,
  })
  @IsInt()
  @Min(0)
  @Max(30)
  readonly age: number;

  @ApiProperty({
    description: 'The breed of the cat',
    example: 'Siamese',
  })
  @IsString()
  readonly breed: string;

  @ApiProperty({
    description: 'Vaccination status of the cat',
    example: true,
  })
  @IsBoolean()
  readonly vaccinated: boolean;

  @ApiProperty({
    description: 'Contact email of the cat owner',
    example: 'owner@example.com',
  })
  @IsEmail()
  readonly ownerEmail: string;
}
