import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

import { useClasses } from '../hooks/use-classes';

export default function ClassTable() {
  const { data: classes } = useClasses();

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table sx={{ minWidth: 650 }} aria-label="classes table">
        <TableHead>
          <TableRow sx={{ bgcolor: '#E2E2E2' }}>
            <TableCell>#</TableCell>
            <TableCell>Class Level</TableCell>
            <TableCell>Class Name</TableCell>
            <TableCell>Form Teacher</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {!classes || classes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} align="center">
                No classes found.
              </TableCell>
            </TableRow>
          ) : (
            classes.map((classItem, index) => (
              <TableRow key={classItem.id} hover>
                <TableCell>{index + 1}</TableCell>
                <TableCell>Primary {classItem.level}</TableCell>
                <TableCell>{classItem.name}</TableCell>
                <TableCell>{classItem.teacher.name}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
