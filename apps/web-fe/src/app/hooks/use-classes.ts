import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  createClass,
  deleteClass,
  getClasses,
} from '../../api/classes.api';

import type { CreateClassInput } from '../types/class';

export const classKeys = {
  all: ['classes'] as const,
};

export function useClasses() {
  return useQuery({
    queryKey: classKeys.all,
    queryFn: getClasses,
  });
}

export function useDeleteClass() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => deleteClass(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: classKeys.all });
    },
  });
}

export function useCreateClass() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateClassInput) => createClass(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: classKeys.all,
      });
    },
  });
}