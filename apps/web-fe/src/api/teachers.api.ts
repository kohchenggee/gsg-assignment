import { API_BASE_URL } from "./config";

export interface Teacher {
  id: number;
  email: string;
  name: string;
  number: number;
  subject: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTeacherInput {
  email: string;
  name: string;
  number: string;
  subject: string;
}


export async function getTeachers(): Promise<Teacher[]> {
  const response = await fetch(`${API_BASE_URL}/teachers`);

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || 'Failed to fetch teachers');
  }

  return response.json();
}

export async function createTeacher(
  data: CreateTeacherInput,
): Promise<Teacher> {
  const response = await fetch(`${API_BASE_URL}/teachers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      Array.isArray(error?.message)
        ? error.message.join(', ')
        : error?.message || 'Failed to create teacher',
    );
  }

  return response.json();
}