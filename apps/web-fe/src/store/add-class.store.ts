import { create } from 'zustand';

export type AddClassForm = {
  level: string;
  name: string;
  teacherId: string;
};

type AddClassState = {
  values: AddClassForm;
  errors: Partial<Record<keyof AddClassForm, string>>;
  setField: (field: keyof AddClassForm, value: string) => void;
  validate: () => boolean;
  reset: () => void;
};

const initialValues: AddClassForm = {
  level: '',
  name: '',
  teacherId: '',
};

export const useAddClassStore = create<AddClassState>((set, get) => ({
  values: initialValues,
  errors: {},

  setField: (field, value) => {
    set((state) => ({
      values: {
        ...state.values,
        [field]: value,
      },
      errors: {
        ...state.errors,
        [field]: '',
      },
    }));
  },

  validate: () => {
    const { values } = get();
    const errors: AddClassState['errors'] = {};

    if (!values.level) {
      errors.level = 'Class level is required';
    }

    if (!values.name.trim()) {
      errors.name = 'Class name is required';
    }

    if (!values.teacherId) {
      errors.teacherId = 'Form teacher is required';
    }

    set({ errors });

    return Object.keys(errors).length === 0;
  },

  reset: () => {
    set({
      values: initialValues,
      errors: {},
    });
  },
}));
