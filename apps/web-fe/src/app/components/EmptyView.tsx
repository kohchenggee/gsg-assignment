import { Box, Stack, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

type EmptyViewProps = {
  label: string;
  buttonLabel: string;
  buttonOnClick: () => void;
};
const EmptyView = ({ label, buttonLabel, buttonOnClick }: EmptyViewProps) => {
  return (
    <Box
      sx={{
        width: '1344px',
        height: '636px',
        bgcolor: 'white',
        borderRadius: 1,
        boxShadow: 3,
        textAlign: 'center',
        alignContent: 'center',
      }}
    >
      <Stack spacing={3} sx={{ textAlign: 'center', alignItems: 'center' }}>
        <Typography sx={{ fontWeight: 800, fontSize: 18 }}>{label}</Typography>
        <Button
          size="large"
          sx={{ width: '200px' }}
          variant="contained"
          startIcon={<AddIcon />}
          onClick={buttonOnClick}
        >
          {buttonLabel}
        </Button>
      </Stack>
    </Box>
  );
};

export default EmptyView;
