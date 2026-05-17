import { Box, CircularProgress, Typography } from '@mui/material';

export default function Loader({ message = 'Loading data...' }) {
  return (
    <Box sx={{ py: 8, textAlign: 'center' }}>
      <CircularProgress />
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        {message}
      </Typography>
    </Box>
  );
}
