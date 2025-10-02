import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ example: 'design interface' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'mr. yasin' })
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({ example: 2005 })
  @IsNumber()
  year: number;
}