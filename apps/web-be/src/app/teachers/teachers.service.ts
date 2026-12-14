import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@org/api-database/prisma-service';
import { CreateTeacherDto } from './dto/create-teacher.dto';

@Injectable()
export class TeachersService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.teacher.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  create(dto: CreateTeacherDto) {
    return this.prisma.teacher
      .create({
        data: {
          email: dto.email,
          name: dto.name,
          number: dto.number,
          subject: dto.subject,
        },
      })
      .catch((error) => {
        const code = (error as { code?: string }).code;
        const cause = (error as { cause?: { kind?: string } }).cause;

        if (code === 'P2002' || cause?.kind === 'UniqueConstraintViolation') {
          throw new ConflictException(
            `A teacher with email "${dto.email}" already exists`,
          );
        }

        throw error;
      });
  }

  async remove(id: number) {
    try {
      return await this.prisma.teacher.delete({
        where: { id },
      });
    } catch (error) {
      const code = (error as { code?: string }).code;

      if (code === 'P2025') {
        throw new NotFoundException(`Teacher with ID ${id} not found`);
      }

      if (code === 'P2003') {
        throw new ConflictException(
          `Teacher with ID ${id} is assigned to one or more classes`,
        );
      }

      throw error;
    }
  }
}