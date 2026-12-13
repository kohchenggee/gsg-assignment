import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  createTeacher,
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