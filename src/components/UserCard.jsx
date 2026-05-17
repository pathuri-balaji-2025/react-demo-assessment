import BusinessIcon from '@mui/icons-material/Business';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Box, Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function UserCard({ user }) {
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        border: '1px solid #e2e8f0',
        transition: 'all 0.2s ease',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 18px 35px rgba(15,23,42,0.12)' }
      }}
    >
      <CardActionArea
        aria-label={`View details for ${user.name}`}
        onClick={() => navigate(`/details/${user.id}`)}
        sx={{ height: '100%' }}
      >
        <CardContent sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Box>
              <Typography variant="h6" fontWeight={800} color="secondary">
                {user.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                @{user.username}
              </Typography>
            </Box>

            <Stack spacing={1.2}>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <EmailIcon fontSize="small" color="primary" />
                <Typography variant="body2">{user.email}</Typography>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <BusinessIcon fontSize="small" color="primary" />
                <Typography variant="body2">{user.company?.name || 'Company not listed'}</Typography>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <LocationOnIcon fontSize="small" color="primary" />
                <Typography variant="body2">{user.address?.city || 'City not listed'}</Typography>
              </Stack>
            </Stack>

            <Chip label="View details" color="primary" variant="outlined" sx={{ width: 'fit-content' }} />
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
