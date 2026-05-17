import { Alert } from '@mui/material';

export default function ErrorAlert({ message }) {
  return (
    <Alert severity="error" sx={{ my: 3 }}>
      {message}
    </Alert>
  );
}
