import { ThemeProvider, createTheme } from '@mui/material/styles';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import UserCard from '../components/UserCard.jsx';

const theme = createTheme();
const sampleUser = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'leanne@example.com',
  company: { name: 'Romaguera-Crona' },
  address: { city: 'Gwenborough' }
};

describe('UserCard', () => {
  it('renders the main user details in the card', () => {
    render(
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <UserCard user={sampleUser} />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('@Bret')).toBeInTheDocument();
    expect(screen.getByText('leanne@example.com')).toBeInTheDocument();
    expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument();
    expect(screen.getByText('Gwenborough')).toBeInTheDocument();
  });
});
