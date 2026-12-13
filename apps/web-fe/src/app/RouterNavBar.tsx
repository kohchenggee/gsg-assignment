import { AppBar, Toolbar, Typography, Tabs, Tab, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import SchoolIcon from '@mui/icons-material/School';

const ROUTES = ['/', '/classes', '/teachers'];

export function RouterNavTabs() {
  const { pathname } = useLocation();
  // Fallback to false if the current path isn't one of the tabs
  const currentTab = ROUTES.includes(pathname) ? pathname : false;

  return (
    <AppBar position="static">
      <Toolbar
        disableGutters
        sx={{
          bgcolor: 'white',
          py: '19py',
          px: 6,
          minHeight: { xs: 54, sm: 54 },
        }}
      >
        <Box sx={{ pr: 5, display: 'flex', alignItems: 'center', gap: '3px' }}>
          <SchoolIcon sx={{ width: 32, height: 32, color: '#135BB4' }} />
          <Typography sx={{ fontSize: 18, mr: 4, color: '#135BB4' }}>
            School Portal
          </Typography>
        </Box>

        <Tabs
          value={currentTab}
          textColor="inherit"
          indicatorColor="secondary"
          slotProps={{
            indicator: {
              sx: {
                backgroundColor: '#135BB4',
              },
            },
          }}
          sx={{
            minHeight: 54,
            '& .MuiTab-root': {
              textTransform: 'none',
              minHeight: 54,
              color: '#135BB4',
              fontWeight: 600,
            },
          }}
        >
          <Tab
            label="Classes"
            value="/classes"
            component={Link}
            to="/classes"
          />
          <Tab
            label="Teachers"
            value="/teachers"
            component={Link}
            to="/teachers"
          />
        </Tabs>
      </Toolbar>
    </AppBar>
  );
}
