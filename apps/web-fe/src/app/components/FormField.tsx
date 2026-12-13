import {
  FormControl,
  FormLabel,
  TextField,
} from '@mui/material';

type FormFieldProps = {
  label: string;
  value: string;
  error?: string;
  placeholder?: string;
  type?: string;
  helperText?: string;
  onChange: (value: string) => void;
};

export default function FormField({
  label,
  value,
  error,
  type = 'text',
  placeholder,
  helperText,
  onChange,
}: FormFieldProps) {
  return (
    <FormControl fullWidth error={Boolean(error)}>
      <FormLabel sx={{ mb: 0.75, color: 'text.primary' }}>
        {label}
      </FormLabel>

      <TextField
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        error={Boolean(error)}
        helperText={error || helperText || ' '}
        fullWidth
        size="small"
      />
    </FormControl>
  );
}