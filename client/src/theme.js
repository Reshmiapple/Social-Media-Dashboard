import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#6366f1' },
    background: {
      default: '#0f172a',
      paper: '#020617'
    }
  },
  typography: {
    fontFamily: 'Inter, Roboto, sans-serif'
  }
});

export default theme;
