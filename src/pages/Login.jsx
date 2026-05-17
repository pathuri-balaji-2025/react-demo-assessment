import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Alert, Avatar, Box, Button, Container, Paper, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { VALID_DEMO_PHONE, validatePhoneNumber } from '../utils/validation.js';

export default function Login() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/main" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationError = validatePhoneNumber(phoneNumber);

    if (validationError) {
      setError(validationError);
      return;
    }

    const result = login(phoneNumber);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate('/main', { replace: true });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 45%, #e0f2fe 100%)'
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={0} sx={{ p: { xs: 3, sm: 4 }, border: '1px solid #e2e8f0' }}>
          <Stack spacing={3} sx={{ alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 58, height: 58 }}>
              <LockOutlinedIcon />
            </Avatar>

            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" fontWeight={900} color="secondary">
                Welcome Back
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Enter the demo phone number to open the protected user directory.
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }} noValidate>
              <Stack spacing={2.5}>
                <TextField
                  label="Phone Number"
                  placeholder={VALID_DEMO_PHONE}
                  value={phoneNumber}
                  onChange={(event) => {
                    setPhoneNumber(event.target.value);
                    setError('');
                  }}
                  fullWidth
                  autoFocus
                  autoComplete="tel"
                  inputMode="tel"
                  error={Boolean(error)}
                />

                {error && <Alert severity="error">{error}</Alert>}

                <Button type="submit" variant="contained" size="large" fullWidth sx={{ py: 1.4, fontWeight: 800 }}>
                  Login
                </Button>

                <Alert severity="info" icon={false}>
                  Demo valid login: <strong>{VALID_DEMO_PHONE}</strong>
                </Alert>
              </Stack>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
