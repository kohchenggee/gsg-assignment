import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import { useNavigate } from 'react-router-dom';

import FormField from '../components/FormField';
import SelectField from '../components/SelectField';
import { useCreateClass } from '../hooks/use-classes';
import { useTeachers } from '../hooks/use-teachers';
import { useAddClassStore } from '../../store/add-class.store';
import { classLevels } from '../../constants/classLevels';

type AddClassProps = {
  onCancel: () => void;
};

export function AddClassForm({ onCancel }: AddClassProps) {
  const navigate = useNavigate();
  const values = useAddClassStore((state) => state.values);
  const errors = useAddClassStore((state) => state.errors);
  const setField = useAddClassStore((state) => state.setField);
  const validate = useAddClassStore((state) => state.validate);
  const reset = useAddClassStore((state) => state.reset);

  const createClass = useCreateClass();
  const teachers = useTeachers();

  const teacherOptions =
    teachers.data && teachers.data.length > 0
      ? teachers.data.map((teacher) => ({
          label: teacher.name,
          value: teacher.email,
        }))
      : !teachers.isLoading && !teachers.isError
        ? [
            {
              label: 'No existing teachers.',
              highlightLabel: 'Add a teacher',
              value: '__add_teacher__',
            },
          ]
        : [];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    createClass.mutate(
      {
        level: `Primary ${values.level}`,
        name: values.name,
        teacherEmail: values.teacherEmail,
      },
      {
        onSuccess: () => {
          reset();
          onCancel();
        },
      },
    );
  };

  const handleCancel = () => {
    reset();
    onCancel();
  };

  return (
    <Stack spacing="20px">
      <Typography variant="h5" sx={{ fontWeight: 800 }}>
        Add Class
      </Typography>
      <Box component="form" noValidate onSubmit={handleSubmit}>
        <Box sx={{ p: 4, bgcolor: 'white', borderRadius: 1, boxShadow: 3 }}>
          <Stack spacing={2} sx={{ maxWidth: '440px' }}>
            <SelectField
              label="Class Level"
              value={values.level}
              options={classLevels}
              placeholder="Select a class level"
              error={errors.level}
              onChange={(value) => setField('level', value)}
            />

            <FormField
              label="Class Name"
              value={values.name}
              placeholder="Class name"
              error={errors.name}
              onChange={(value) => setField('name', value)}
            />

            <SelectField
              label="Form Teacher"
              value={values.teacherEmail}
              options={teacherOptions}
              placeholder="Select a form teacher"
              error={errors.teacherEmail}
              helperText={
                teachers.isLoading
                  ? 'Loading teachers...'
                  : teachers.isError
                    ? 'Failed to load teachers.'
                    : undefined
              }
              onChange={(value) => {
                if (value === '__add_teacher__') {
                  navigate('/teachers/add');
                  return;
                }

                setField('teacherEmail', value);
              }}
            />

            {createClass.isError && (
              <Alert severity="error">
                {createClass.error instanceof Error
                  ? createClass.error.message
                  : 'Failed to create class.'}
              </Alert>
            )}
          </Stack>
        </Box>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            pt: 3,
            width: '100%',
          }}
        >
          <Button
            variant="outlined"
            onClick={handleCancel}
            disabled={createClass.isPending}
            startIcon={<KeyboardBackspaceIcon />}
            sx={{ bgcolor: 'white', height: '48px', minWidth: '130px' }}
          >
            Back
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={createClass.isPending || teachers.isLoading}
            sx={{ height: '48px', minWidth: '130px' }}
          >
            {createClass.isPending ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              'Add Class'
            )}
          </Button>
        </Stack>
      </Box>
    </Stack>
  );
}
