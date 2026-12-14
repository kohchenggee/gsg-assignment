import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClassDto {
  @ApiProperty({
    example: 'Primary 3',
    description: 'Class level (Primary 1 to Primary 6)',
    minimum: 1,
    maximum: 6,
  })
  @IsIn([1, 2, 3, 4, 5, 6, 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'])
  level!: number | string;

  @ApiProperty({
    example: 'Mathematics Class A',
    description: 'Class name',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 1,
    description: 'Legacy ID of the teacher assigned to this class',
    minimum: 1,
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  teacherId?: number;

  @ApiProperty({
    example: 'teacher@example.com',
    description: 'Email of the teacher assigned to this class',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  teacherEmail?: string;
}