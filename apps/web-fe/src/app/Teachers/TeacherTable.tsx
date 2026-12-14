import { useTeachers } from '../hooks/use-teachers';
import { subjects } from '../../constants/subjects';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

const TeacherTable = () => {
  const { data: teachers } = useTeachers();
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table sx={{ minWidth: 650 }} aria-label="teachers table">
        <TableHead>
          <TableRow sx={{bgcolor:'#E2E2E2'}}>
            <TableCell>#</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Subject</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Work Contact</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {!teachers || teachers.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                No teachers found.
              </TableCell>
            </TableRow>
          ) : (
            teachers.map((teacher, index) => (
              <TableRow key={`${teacher.email}-${index}`} hover>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{teacher.name}</TableCell>
                <TableCell>
                  {subjects.find((subject) => subject.value === teacher.subject)
                    ?.label ?? teacher.subject}
                </TableCell>
                <TableCell>{teacher.email}</TableCell>
                <TableCell>{teacher.contactNumber}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TeacherTable;
