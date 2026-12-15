import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import TeacherTable from './TeacherTable';
import { useTeachers } from '../hooks/use-teachers';

vi.mock('../hooks/use-teachers', () => ({
  useTeachers: vi.fn(),
}));

describe('TeacherTable', () => {
  it('renders teacher labels and contact numbers', () => {
    vi.mocked(useTeachers).mockReturnValue({
      data: [
        {
          name: 'Mary',
          subject: 'MATH',
          email: 'teachermary@gmail.com',
          contactNumber: '68129414',
        },
      ],
    } as ReturnType<typeof useTeachers>);

    render(<TeacherTable />);

    expect(screen.getByText('Mary')).toBeTruthy();
    expect(screen.getByText('Mathematics')).toBeTruthy();
    expect(screen.getByText('teachermary@gmail.com')).toBeTruthy();
    expect(screen.getByText('68129414')).toBeTruthy();
  });
});
