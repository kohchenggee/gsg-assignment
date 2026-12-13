import {
  Box,
  FormControl,
  FormHelperText,
  FormLabel,
  MenuItem,
  Select,
} from '@mui/material';

export type SelectOption = {
  label: string;
  value: string;
  secondaryLabel?: string;
  highlightLabel?: string;
};

type SelectFieldProps = {
  label: string;
  value: string;
  options: SelectOption[];
  error?: string;
  placeholder?: string;
  helperText?: string;
  onChange: (value: string) => void;
};

export default function SelectField({
  label,
  value,
  options,
  error,
  placeholder = 'Select an option',
  helperText,
  onChange,
}: SelectFieldProps) {
  return (
    <FormControl fullWidth error={Boolean(error)}>
      <FormLabel sx={{ mb: 0.75, color: 'text.primary' }}>
        {label}
      </FormLabel>

      <Select
        value={value}
        displayEmpty
        onChange={(event) => onChange(event.target.value)}
        size="small"
      >
        <MenuItem value="" disabled>
          {placeholder}
        </MenuItem>

        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.secondaryLabel || option.highlightLabel ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', py: 0.25 }}>
                <Box component="span">{option.label}</Box>
                {option.secondaryLabel && (
                  <Box component="span" sx={{ color: 'text.secondary' }}>
                    {option.secondaryLabel}
                  </Box>
                )}
                {option.highlightLabel && (
                  <Box component="span" sx={{ color: '#75489F'}}>
                    {option.highlightLabel}
                  </Box>
                )}
              </Box>
            ) : (
              option.label
            )}
          </MenuItem>
        ))}
      </Select>

      <FormHelperText>{error || helperText || ' '}</FormHelperText>
    </FormControl>
  );
}
