import { ConflictException, NotFoundException } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import type { PrismaService } from '@org/api-database/prisma-service';

describe('TeachersService', () => {
  let service: TeachersService;
  let prisma: {
    teacher: {
      findMany: jest.Mock;
      create: jest.Mock;
      delete: jest.Mock;
    };
  };

  beforeEach(() => {
    prisma = {
      teacher: {
        findMany: jest.fn(),
        create: jest.fn(),
        delete: jest.fn(),
      },
    };

    service = new TeachersService(prisma as unknown as PrismaService);
  });

  it('returns teachers in the public data shape', async () => {
    prisma.teacher.findMany.mockResolvedValue([
      {
        id: 1,
        name: 'Mary',
        subject: 'MATH',
        email: 'teachermary@gmail.com',
        contactNumber: '68129414',
      },
    ]);

    await expect(service.findAll()).resolves.toEqual({
      data: [
        {
          name: 'Mary',
          subject: 'Mathematics',
          email: 'teachermary@gmail.com',
          contactNumber: '68129414',
        },
      ],
    });
  });

  it('creates a teacher and returns the public shape', async () => {
    prisma.teacher.create.mockResolvedValue({
      id: 1,
      name: 'Mary',
      subject: 'MATH',
      email: 'teachermary@gmail.com',
      contactNumber: '68129414',
    });

    await expect(
      service.create({
        name: 'Mary',
        subject: 'MATH',
        email: 'teachermary@gmail.com',
        contactNumber: '68129414',
      }),
    ).resolves.toEqual({
      name: 'Mary',
      subject: 'Mathematics',
      email: 'teachermary@gmail.com',
      contactNumber: '68129414',
    });
  });

  it('returns a conflict for a duplicate email', async () => {
    prisma.teacher.create.mockRejectedValue({ code: 'P2002' });

    await expect(
      service.create({
        name: 'Mary',
        subject: 'MATH',
        email: 'teachermary@gmail.com',
        contactNumber: '68129414',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('returns not found when deleting a missing teacher', async () => {
    prisma.teacher.delete.mockRejectedValue({ code: 'P2025' });

    await expect(
      service.remove('missing@gmail.com'),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('returns conflict when deleting a teacher assigned to classes', async () => {
    prisma.teacher.delete.mockRejectedValue({ code: 'P2003' });

    await expect(
      service.remove('teacher@gmail.com'),
    ).rejects.toBeInstanceOf(ConflictException);
  });
});
