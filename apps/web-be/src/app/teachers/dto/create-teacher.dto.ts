import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTeacherDto {
  @ApiProperty({ example: 'teacher@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'John Tan' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: '88888888' })
  @IsString()
  @Matches(/^\d{8}$/, {
    message: 'Contact number must be exactly 8 digits',
  })
  contactNumber!: string;

  @ApiProperty({ example: 'Mathematics' })
  @IsString()
  @IsNotEmpty()
  subject!: string;
}