import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { ClassesService } from './classes.service';
import { CreateClassDto } from './dto/create-class.dto';

@ApiTags('Classes')
@Controller('classes')
export class ClassesController {
  constructor(private readonly classesService: ClassesService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve all classes' })
  @ApiOkResponse({ description: 'Classes retrieved successfully' })
  findAll() {
    return this.classesService.findAll();
  }

  @Post()
  @ApiOperation({ summary: 'Create a class and assign a teacher' })
  @ApiCreatedResponse({ description: 'Class created successfully' })
  @ApiBadRequestResponse({ description: 'Invalid request data' })
  @ApiNotFoundResponse({
    description: 'Teacher with the specified ID does not exist',
  })
  @ApiConflictResponse({
    description: 'A class with the name already exists',
  })
  create(@Body() dto: CreateClassDto) {
    return this.classesService.create(dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a class' })
  @ApiOkResponse({ description: 'Class deleted successfully' })
  @ApiNotFoundResponse({ description: 'Class not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.classesService.remove(id);
  }
}