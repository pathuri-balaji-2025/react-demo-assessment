import { ThemeProvider, createTheme } from '@mui/material/styles';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext.jsx';
import Login from '../pages/Login.jsx';

const theme = createTheme();

function renderLogin() {
  return render(
    <ThemeProvider theme={theme}>
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    </ThemeProvider>
  );
}

afterEach(() => {
  window.localStorage.clear();
});

describe('Login page', () => {
  it('shows a required-field error when the form is submitted empty', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole('button', { name: /login/i }));

    expect(await screen.findByText('Phone number is required.')).toBeInTheDocument();
  });

  it('shows an error when the phone does not use the +254 country code', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText(/phone number/i), '+15551234567');
    await user.click(screen.getByRole('button', { name: /login/i }));

    expect(await screen.findByText('Phone number must start with country code +254.')).toBeInTheDocument();
  });
});
