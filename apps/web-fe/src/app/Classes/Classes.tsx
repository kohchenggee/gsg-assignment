import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import { useClasses } from '../hooks/use-classes';
import { useState, type ReactNode } from 'react';
import EmptyView from '../components/EmptyView';
import { AddClassForm } from './AddClassForm';
import ClassTable from './ClassTable';

const Classes = (): ReactNode => {
  const { data, isLoading, error } = useClasses();
  const [addClass, setAddClass] = useState(false);

  if (addClass) return <AddClassForm onCancel={() => setAddClass(false)} />;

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
        {error instanceof Error ? error.message : 'Failed to load classes.'}
      </Alert>
    );
  }

  if (data) {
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
              Classes
            </Typography>
            {data?.length > 0 && !addClass && (
              <Button
                size="large"
                sx={{ width: '200px' }}
                variant="contained"
                onClick={() => setAddClass(true)}
              >
                Add Class
              </Button>
            )}
          </Box>
          {data?.length === 0 && (
            <EmptyView
              buttonLabel="Add Class"
              label="There are no existings classes yet."
              buttonOnClick={() => setAddClass(true)}
            />
          )}
          {data?.length > 0 && (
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
              <ClassTable />
            </Box>
          )}
        </Stack>
      </Box>
    );
  }

  return null;
};

export default Classes;
