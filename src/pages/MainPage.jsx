import { Box, Container, Grid, Paper, Stack, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert.jsx';
import Loader from '../components/Loader.jsx';
import Navbar from '../components/Navbar.jsx';
import SearchBar from '../components/SearchBar.jsx';
import UserCard from '../components/UserCard.jsx';
import { getUsers } from '../services/api.js';

export default function MainPage() {
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setIsLoading(true);
        setError('');
        const data = await getUsers(controller.signal);
        setUsers(data);
      } catch (requestError) {
        if (requestError.name !== 'CanceledError') {
          setError('Unable to load users. Please check your internet connection and try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = searchText.toLowerCase().trim();

    if (!query) return users;

    return users.filter((user) => {
      const searchableText = [
        user.name,
        user.username,
        user.email,
        user.company?.name,
        user.address?.city
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [searchText, users]);

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Stack spacing={4}>
          <Box>
            <Typography variant="h3" fontWeight={900} color="secondary" sx={{ fontSize: { xs: 32, md: 44 } }}>
              User Directory
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 720 }}>
              Browse user records from JSONPlaceholder and filter the results instantly by name, email, company, or city.
            </Typography>
          </Box>

          <Paper elevation={0} sx={{ p: { xs: 2, sm: 3 }, border: '1px solid #e2e8f0' }}>
            <SearchBar value={searchText} onChange={setSearchText} />
          </Paper>

          {isLoading && <Loader message="Fetching users..." />}
          {error && <ErrorAlert message={error} />}

          {!isLoading && !error && (
            <>
              <Typography variant="body2" color="text.secondary">
                Showing {filteredUsers.length} of {users.length} users
              </Typography>

              {filteredUsers.length === 0 ? (
                <Paper elevation={0} sx={{ p: 5, textAlign: 'center', border: '1px dashed #cbd5e1' }}>
                  <Typography fontWeight={700}>No users found</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Try a different name, email, company, or city.
                  </Typography>
                </Paper>
              ) : (
                <Grid container spacing={3}>
                  {filteredUsers.map((user) => (
                    <Grid item xs={12} sm={6} md={4} key={user.id}>
                      <UserCard user={user} />
                    </Grid>
                  ))}
                </Grid>
              )}
            </>
          )}
        </Stack>
      </Container>
    </>
  );
}
