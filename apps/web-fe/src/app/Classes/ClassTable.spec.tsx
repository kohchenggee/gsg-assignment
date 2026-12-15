import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import ClassTable from './ClassTable';
import { useClasses } from '../hooks/use-classes';

vi.mock('../hooks/use-classes', () => ({
  useClasses: vi.fn(),
}));

describe('ClassTable', () => {
  it('renders public class and form teacher fields', () => {
    vi.mocked(useClasses).mockReturnValue({
      data: [
        {
          level: 'Primary 1',
          name: 'Class 1A',
          formTeacher: { name: 'Mary' },
        },
      ],
    } as ReturnType<typeof useClasses>);

    render(<ClassTable />);

    expect(screen.getByText('Primary 1')).toBeTruthy();
    expect(screen.getByText('Class 1A')).toBeTruthy();
    expect(screen.getByText('Mary')).toBeTruthy();
  });
});
