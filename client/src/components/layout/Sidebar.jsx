import { Drawer, List, ListItem, ListItemText } from '@mui/material';

export default function Sidebar() {
  return (
    <Drawer variant="permanent">
      <List>
        {['Dashboard', 'Analytics', 'Accounts', 'Settings'].map(item => (
          <ListItem button key={item}>
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
