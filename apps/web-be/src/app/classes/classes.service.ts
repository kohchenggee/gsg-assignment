import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@org/api-database/prisma-service';
import { CreateClassDto } from './dto/create-class.dto';

@Injectable()
export class ClassesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const classes = await this.prisma.class.findMany({
      include: {
        teacher: true,
      },
      orderBy: {
        id: 'asc',
      },
    });

    return {
      data: classes.map(({ level, name, teacher }) => ({
        level: `Primary ${level}`,
        name,
        formTeacher: {
          name: teacher.name,
        },
      })),
    };
  }

  async create(dto: CreateClassDto) {
  if (!dto.teacherId && !dto.teacherEmail) {
    throw new BadRequestException('Teacher ID or teacher email is required');
  }

  const level = typeof dto.level === 'string'
    ? Number(dto.level.replace('Primary ', ''))
    : dto.level;

  const created = await this.prisma.class.create({
    data: {
      name: dto.name,
      level,
      teacher: {
        connect: dto.teacherEmail
          ? { email: dto.teacherEmail }
          : { id: dto.teacherId as number },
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
        dto.teacherEmail
          ? `Teacher with email ${dto.teacherEmail} not found`
          : `Teacher with ID ${dto.teacherId} not found`,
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

  return {
    level: `Primary ${created.level}`,
    name: created.name,
    teacherEmail: dto.teacherEmail ?? created.teacher.email,
  };
}

  async remove(name: string) {
    try {
      await this.prisma.class.delete({
        where: { name },
      });

      return { name };
    } catch (error) {
      const code = (error as { code?: string }).code;

      if (code === 'P2025') {
        throw new NotFoundException(`Class named "${name}" not found`);
      }

      throw error;
    }
  }
}