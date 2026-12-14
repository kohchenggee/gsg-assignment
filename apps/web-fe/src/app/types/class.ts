export type PublicClass = {
  level: string;
  name: string;
  formTeacher: {
    name: string;
  };
};

export type Class = PublicClass;

export type CreateClassInput = {
  name: string;
  level: number | string;
  teacherId?: number;
  teacherEmail?: string;
};