import LogoutIcon from '@mui/icons-material/Logout';
import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <AppBar position="static" elevation={0} sx={{ background: '#0f172a' }}>
      <Toolbar sx={{ maxWidth: 1180, width: '100%', mx: 'auto' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" fontWeight={800}>
            React Demo App
          </Typography>
          <Typography variant="caption" sx={{ color: '#cbd5e1' }}>
            Technical Interview Assessment
          </Typography>
        </Box>
        <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
