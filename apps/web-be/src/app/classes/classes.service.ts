import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@org/api-database/prisma-service';
import { CreateClassDto } from './dto/create-class.dto';

@Injectable()
export class ClassesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.class.findMany({
      include: {
        teacher: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  create(dto: CreateClassDto) {
  return this.prisma.class.create({
    data: {
      name: dto.name,
      level: dto.level,
      teacher: {
        connect: {
          id: dto.teacherId,
        },
      },
    },
    include: {
      teacher: true,
    },
  }).catch((error) => {
    const code = (error as { code?: string }).code;
    const cause = (error as { cause?: { kind?: string } }).cause;

    if (code === 'P2025') {
      throw new NotFoundException(
        `Teacher with ID ${dto.teacherId} not found`,
      );
    }

    if (
      code === 'P2002' ||
      cause?.kind === 'UniqueConstraintViolation'
    ) {
      throw new ConflictException(`A class named "${dto.name}" already exists`);
    }

    throw error;
  });
}

  async remove(id: number) {
    try {
      return await this.prisma.class.delete({
        where: { id },
      });
    } catch (error) {
      const code = (error as { code?: string }).code;

      if (code === 'P2025') {
        throw new NotFoundException(`Class with ID ${id} not found`);
      }

      throw error;
    }
  }
}