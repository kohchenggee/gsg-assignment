import { ConflictException, NotFoundException } from '@nestjs/common';
import { ClassesService } from './classes.service';
import type { PrismaService } from '@org/api-database/prisma-service';

describe('ClassesService', () => {
  let service: ClassesService;
  let prisma: {
    class: {
      findMany: jest.Mock;
      create: jest.Mock;
      delete: jest.Mock;
    };
  };

  beforeEach(() => {
    prisma = {
      class: {
        findMany: jest.fn(),
        create: jest.fn(),
        delete: jest.fn(),
      },
    };

    service = new ClassesService(prisma as unknown as PrismaService);
  });

  it('returns classes in the public data shape', async () => {
    prisma.class.findMany.mockResolvedValue([
      {
        id: 1,
        level: 1,
        name: 'Class 1A',
        teacher: { name: 'Mary' },
      },
    ]);

    await expect(service.findAll()).resolves.toEqual({
      data: [
        {
          level: 'Primary 1',
          name: 'Class 1A',
          formTeacher: { name: 'Mary' },
        },
      ],
    });
  });

  it('creates a class using the teacher email', async () => {
    prisma.class.create.mockResolvedValue({
      level: 1,
      name: 'Class 1A',
      teacher: { email: 'teachermary@gmail.com' },
    });

    await expect(
      service.create({
        level: 'Primary 1',
        name: 'Class 1A',
        teacherEmail: 'teachermary@gmail.com',
      }),
    ).resolves.toEqual({
      level: 'Primary 1',
      name: 'Class 1A',
      teacherEmail: 'teachermary@gmail.com',
    });
  });

  it('returns not found when the form teacher email is missing', async () => {
    prisma.class.create.mockRejectedValue({ code: 'P2025' });

    await expect(
      service.create({
        level: 'Primary 1',
        name: 'Class 1A',
        teacherEmail: 'missing@gmail.com',
      }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('returns conflict for a duplicate class name', async () => {
    prisma.class.create.mockRejectedValue({ code: 'P2002' });

    await expect(
      service.create({
        level: 'Primary 1',
        name: 'Class 1A',
        teacherEmail: 'teacher@gmail.com',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('returns not found when deleting a missing class', async () => {
    prisma.class.delete.mockRejectedValue({ code: 'P2025' });

    await expect(service.remove('Missing Class')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
