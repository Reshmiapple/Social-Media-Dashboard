import { Paper, Typography } from '@mui/material';

export default function StatsCard({ title, value }) {
  return (
    <Paper sx={{ p: 2, borderRadius: 2 }}>
      <Typography variant="subtitle2">{title}</Typography>
      <Typography variant="h4">{value}</Typography>
    </Paper>
  );
}
