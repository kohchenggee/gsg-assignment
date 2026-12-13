import {
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClassDto {
  @ApiProperty({
    example: 3,
    description: 'Class level (Primary 1 to Primary 6)',
    minimum: 1,
    maximum: 6,
  })
  @IsInt()
  @Min(1)
  @Max(6)
  level!: number;

  @ApiProperty({
    example: 'Mathematics Class A',
    description: 'Class name',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 1,
    description: 'ID of the teacher assigned to this class',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  teacherId!: number;
}