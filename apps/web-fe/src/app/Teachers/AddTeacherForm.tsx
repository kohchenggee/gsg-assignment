import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';

import { useCreateTeacher } from '../hooks/use-teachers';
import { useAddTeacherStore } from '../../store/add-teacher.store';
import FormField from '../components/FormField';
import SelectField from '../components/SelectField';
import { subjects } from '../../constants/subjects';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';

type AddTeacherProps = {
  onCancel: () => void;
};

export function AddTeacherForm({ onCancel }: AddTeacherProps) {
  const values = useAddTeacherStore((state) => state.values);
  const errors = useAddTeacherStore((state) => state.errors);
  const setField = useAddTeacherStore((state) => state.setField);
  const validate = useAddTeacherStore((state) => state.validate);
  const reset = useAddTeacherStore((state) => state.reset);

  const createTeacher = useCreateTeacher();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    createTeacher.mutate(values, {
      onSuccess: () => {
        reset();
        onCancel();
      },
    });
  };

  const handleCancel = () => {
    reset();
    onCancel();
  };

  return (
    <Stack spacing="20px">
      <Typography variant="h5" sx={{ fontWeight: 800 }}>
        Add Teacher
      </Typography>
      <Box component="form" noValidate onSubmit={handleSubmit}>
        <Box sx={{ p: 4, bgcolor: 'white', borderRadius: 1, boxShadow: 3 }}>
          <Stack spacing={2} sx={{ maxWidth: '440px' }}>
            <FormField
              label="Name"
              value={values.name}
              placeholder="Name"
              error={errors.name}
              onChange={(value) => setField('name', value)}
            />

            <SelectField
              label="Subject"
              value={values.subject}
              options={subjects}
              placeholder="Select a subject"
              error={errors.subject}
              onChange={(value) => setField('subject', value)}
            />

            <FormField
              label="Email"
              type="email"
              value={values.email}
              placeholder="Email address"
              error={errors.email}
              onChange={(value) => setField('email', value)}
            />

            <FormField
              label="Work Contact Number"
              type="tel"
              value={values.contactNumber}
              placeholder="e.g. 91234567"
              error={errors.contactNumber}
              helperText="Work contact number"
              onChange={(value) => setField('contactNumber', value)}
            />

            {createTeacher.isError && (
              <Alert severity="error">
                {createTeacher.error instanceof Error
                  ? createTeacher.error.message
                  : 'Failed to create teacher.'}
              </Alert>
            )}
          </Stack>
        </Box>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-end',
            pt: 3,
            width: '100%',
          }}
        >
          <Button
            variant="outlined"
            onClick={handleCancel}
            disabled={createTeacher.isPending}
            startIcon={<KeyboardBackspaceIcon />}
            sx={{ bgcolor: 'white', height: '48px', minWidth: '130px' }}
          >
            Back
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={createTeacher.isPending}
            sx={{ height: '48px', minWidth: '130px' }}
          >
            {createTeacher.isPending ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              'Add Teacher'
            )}
          </Button>
        </Stack>
      </Box>
    </Stack>
  );
}
