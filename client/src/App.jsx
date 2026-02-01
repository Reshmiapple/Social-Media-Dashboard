import { ThemeProvider } from '@mui/material/styles';
import { Grid } from '@mui/material';
import theme from './theme';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/dashboard/Dashboard';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Grid container>
        <Grid item xs={2}><Sidebar /></Grid>
        <Grid item xs={10}><Dashboard /></Grid>
      </Grid>
    </ThemeProvider>
  );
}

export default App;
