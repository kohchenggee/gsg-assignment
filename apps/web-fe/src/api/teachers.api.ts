import { API_BASE_URL } from "./config";

export interface Teacher {
  email: string;
  name: string;
  contactNumber: string;
  subject: string;
}

export interface CreateTeacherInput {
  email: string;
  name: string;
  contactNumber: string;
  subject: string;
}


export async function getTeachers(): Promise<Teacher[]> {
  const response = await fetch(`${API_BASE_URL}/teachers`);

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || 'Failed to fetch teachers');
  }

  const result = await response.json();
  return result.data;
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

export async function deleteTeacher(email: string): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/teachers/${encodeURIComponent(email)}`,
    { method: 'DELETE' },
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      Array.isArray(error?.message)
        ? error.message.join(', ')
        : error?.message || 'Failed to delete teacher',
    );
  }
}