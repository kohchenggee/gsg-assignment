import { fireEvent, render, screen } from '@testing-library/react';
import SelectField from './SelectField';

describe('SelectField', () => {
  it('renders a label, placeholder, and options', () => {
    render(
      <SelectField
        label="Class Level"
        value=""
        placeholder="Select a class level"
        options={[
          { label: 'Primary 1', value: '1' },
          { label: 'Primary 2', value: '2' },
        ]}
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByText('Class Level')).toBeTruthy();
    fireEvent.mouseDown(screen.getByRole('combobox'));
    expect(screen.getByText('Primary 1')).toBeTruthy();
    expect(screen.getByText('Primary 2')).toBeTruthy();
  });

  it('calls onChange with the selected value', () => {
    const onChange = vi.fn();

    render(
      <SelectField
        label="Class Level"
        value=""
        placeholder="Select a class level"
        options={[{ label: 'Primary 1', value: '1' }]}
        onChange={onChange}
      />,
    );

    fireEvent.mouseDown(screen.getByRole('combobox'));
    fireEvent.click(screen.getByText('Primary 1'));

    expect(onChange).toHaveBeenCalledWith('1');
  });
});
