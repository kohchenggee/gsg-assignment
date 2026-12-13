import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import { useTeachers } from '../hooks/use-teachers';
import TeacherTable from './TeacherTable';
import { useState, type ReactNode } from 'react';
import { AddTeacherForm } from './AddTeacherForm';
import EmptyView from '../components/EmptyView';

const Teachers = (): ReactNode => {
  const { data: teachers, isLoading, error } = useTeachers();
  const [addTeacher, setAddTeacher] = useState(false);

  if (addTeacher)
    return <AddTeacherForm onCancel={() => setAddTeacher(false)} />;

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: 'calc(100vh - 140px)',
        }}
      >
        <CircularProgress aria-label="Loading…" />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">
        {error instanceof Error
          ? error.message
          : 'Failed to load teachers.'}
      </Alert>
    );
  }

  if (teachers) {
    return (
      <Box>
        <Stack spacing="20px">
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              Teachers
            </Typography>
            {teachers?.length > 0 && !addTeacher && (
              <Button
                size="large"
                sx={{ width: '200px' }}
                variant="contained"
                onClick={() => setAddTeacher(true)}
              >
                Add Teacher
              </Button>
            )}
          </Box>
          {teachers?.length === 0 && (
            <EmptyView
              label="There are no existings teachers yet."
              buttonLabel="Add Teacher"
              buttonOnClick={() => setAddTeacher(true)}
            />
          )}
          {teachers?.length > 0 && (
            <Box
              sx={{
                bgcolor: 'white',
                borderRadius: 1,
                boxShadow: 3,
                textAlign: 'center',
                p: 4,
                minHeight: '440px',
              }}
            >
              <TeacherTable />
            </Box>
          )}
        </Stack>
      </Box>
    );
  }

  return null;
};

export default Teachers;
