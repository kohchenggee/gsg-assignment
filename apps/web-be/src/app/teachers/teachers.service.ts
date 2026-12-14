import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@org/api-database/prisma-service';
import { CreateTeacherDto } from './dto/create-teacher.dto';

const subjectLabels: Record<string, string> = {
  ENG: 'English Language',
  MTL: 'Mother Tongue Language',
  MATH: 'Mathematics',
  SCN: 'Science',
  ART: 'Art',
  PSY: 'Physical Education',
};

@Injectable()
export class TeachersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const teachers = await this.prisma.teacher.findMany({
      orderBy: {
        id: 'asc',
      },
    });

    return {
      data: teachers.map(({ name, subject, email, contactNumber }) => ({
        name,
        subject: subjectLabels[subject] ?? subject,
        email,
        contactNumber,
      })),
    };
  }

  async create(dto: CreateTeacherDto) {
    const subject = subjectLabels[dto.subject] ?? dto.subject;

    return this.prisma.teacher
      .create({
        data: {
          email: dto.email,
          name: dto.name,
          contactNumber: dto.contactNumber,
          subject,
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
      })
      .then(({ name, subject: storedSubject, email, contactNumber }) => ({
        name,
        subject: subjectLabels[storedSubject] ?? storedSubject,
        email,
        contactNumber,
      }));
  }

  async remove(email: string) {
    try {
      await this.prisma.teacher.delete({
        where: { email },
      });

      return { email };
    } catch (error) {
      const code = (error as { code?: string }).code;

      if (code === 'P2025') {
        throw new NotFoundException(`Teacher with email ${email} not found`);
      }

      if (code === 'P2003') {
        throw new ConflictException(
          `Teacher with email ${email} is assigned to one or more classes`,
        );
      }

      throw error;
    }
  }
}