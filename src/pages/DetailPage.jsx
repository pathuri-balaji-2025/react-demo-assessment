import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BusinessIcon from '@mui/icons-material/Business';
import EmailIcon from '@mui/icons-material/Email';
import LanguageIcon from '@mui/icons-material/Language';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import { Box, Button, Card, CardContent, Container, Divider, Grid, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ErrorAlert from '../components/ErrorAlert.jsx';
import Loader from '../components/Loader.jsx';
import Navbar from '../components/Navbar.jsx';
import { getUserById } from '../services/api.js';

function DetailRow({ icon, label, value }) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Box sx={{ color: 'primary.main', mt: 0.3 }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary" textTransform="uppercase" fontWeight={800}>
          {label}
        </Typography>
        <Typography variant="body1" fontWeight={600} color="secondary">
          {value || 'Not available'}
        </Typography>
      </Box>
    </Stack>
  );
}

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUser() {
      try {
        setIsLoading(true);
        setError('');
        const data = await getUserById(id, controller.signal);
        setUser(data);
      } catch (requestError) {
        if (requestError.name !== 'CanceledError') {
          setError('Unable to load this user. Please return to the main page and try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchUser();

    return () => controller.abort();
  }, [id]);

  const fullAddress = user?.address
    ? `${user.address.suite}, ${user.address.street}, ${user.address.city}, ${user.address.zipcode}`
    : '';

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/main')} sx={{ mb: 3 }}>
          Back to Main Page
        </Button>

        {isLoading && <Loader message="Loading user details..." />}
        {error && <ErrorAlert message={error} />}

        {!isLoading && !error && user && (
          <Card elevation={0} sx={{ border: '1px solid #e2e8f0' }}>
            <CardContent sx={{ p: { xs: 3, md: 5 } }}>
              <Stack spacing={4}>
                <Box>
                  <Typography variant="h3" fontWeight={900} color="secondary" sx={{ fontSize: { xs: 32, md: 44 } }}>
                    {user.name}
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    @{user.username}
                  </Typography>
                </Box>

                <Divider />

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <DetailRow icon={<EmailIcon />} label="Email" value={user.email} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <DetailRow icon={<PhoneIcon />} label="Phone" value={user.phone} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <DetailRow icon={<LanguageIcon />} label="Website" value={user.website} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <DetailRow icon={<BusinessIcon />} label="Company" value={user.company?.name} />
                  </Grid>
                  <Grid item xs={12}>
                    <DetailRow icon={<LocationOnIcon />} label="Address" value={fullAddress} />
                  </Grid>
                </Grid>

                {user.company?.catchPhrase && (
                  <Box sx={{ p: 3, borderRadius: 3, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    <Typography variant="caption" color="text.secondary" textTransform="uppercase" fontWeight={800}>
                      Company Catchphrase
                    </Typography>
                    <Typography variant="body1" fontWeight={600} color="secondary" sx={{ mt: 0.5 }}>
                      “{user.company.catchPhrase}”
                    </Typography>
                  </Box>
                )}
              </Stack>
            </CardContent>
          </Card>
        )}
      </Container>
    </>
  );
}
