import { create } from 'zustand';

export type AddTeacherForm = {
  name: string;
  subject: string;
  email: string;
  number: string;
};

type AddTeacherState = {
  values: AddTeacherForm;
  errors: Partial<Record<keyof AddTeacherForm, string>>;
  setField: (field: keyof AddTeacherForm, value: string) => void;
  validate: () => boolean;
  reset: () => void;
};

const initialValues: AddTeacherForm = {
  name: '',
  subject: '',
  email: '',
  number: '',
};

export const useAddTeacherStore = create<AddTeacherState>((set, get) => ({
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

    const errors: AddTeacherState['errors'] = {};

    if (!values.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!values.subject.trim()) {
      errors.subject = 'Subject is required';
    }

    if (!values.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!values.number.trim()) {
      errors.number = 'Work contact number is required';
    } else if (!/^\d{8}$/.test(values.number)) {
      errors.number = 'Contact number must be exactly 8 digits';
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
