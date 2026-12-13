export type ClassTeacher = {
  id: number;
  name: string;
  email: string;
  number: string;
  subject: string;
};

export type Class = {
  id: number;
  name: string;
  level: number;
  teacherId: number;
  teacher: ClassTeacher;
  createdAt: string;
  updatedAt: string;
};

export type CreateClassInput = {
  name: string;
  level: number;
  teacherId: number;
};