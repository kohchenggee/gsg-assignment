import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  createTeacher,
  deleteTeacher,
  getTeachers,
  type CreateTeacherInput,
} from '../../api/teachers.api';

export const teacherKeys = {
  all: ['teachers'] as const,
};

export function useTeachers() {
  return useQuery({
    queryKey: teacherKeys.all,
    queryFn: getTeachers,
  });
}

export function useDeleteTeacher() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (email: string) => deleteTeacher(email),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teacherKeys.all });
    },
  });
}

export function useCreateTeacher() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTeacherInput) =>
      createTeacher(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: teacherKeys.all,
      });
    },
  });
}