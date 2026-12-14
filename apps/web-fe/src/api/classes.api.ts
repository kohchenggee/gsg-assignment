import { Class, CreateClassInput } from "../app/types/class";
import { API_BASE_URL } from "./config";

export async function getClasses(): Promise<Class[]> {
  const response = await fetch(`${API_BASE_URL}/classes`);

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || 'Failed to fetch classes');
  }

  return response.json();
}

export async function createClass(
  data: CreateClassInput,
): Promise<Class> {
  const response = await fetch(`${API_BASE_URL}/classes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      Array.isArray(error.message)
        ? error.message.join(', ')
        : error.message || 'Failed to create class',
    );
  }

  return response.json();
}