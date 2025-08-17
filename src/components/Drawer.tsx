import React from 'react';
import clsx from 'clsx';
import { Drawer as MuiDrawer, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Home, Contacts, Assessment, BusinessCenter } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
}

const Drawer: React.FC<DrawerProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const handleNavigation = (path: string) => {
    onClose();
    navigate(path);
  };
  return (
    <MuiDrawer open={open} onClose={onClose} aria-label="Main Navigation Drawer">
      <List>
        <ListItem button onClick={() => handleNavigation('/')}> 
          <ListItemIcon><Home /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button onClick={() => handleNavigation('/contacts')}>
          <ListItemIcon><Contacts /></ListItemIcon>
          <ListItemText primary="Contacts" />
        </ListItem>
        <ListItem button onClick={() => handleNavigation('/leads')}>
          <ListItemIcon><BusinessCenter /></ListItemIcon>
          <ListItemText primary="Leads" />
        </ListItem>
        <ListItem button onClick={() => handleNavigation('/reports')}>
          <ListItemIcon><Assessment /></ListItemIcon>
          <ListItemText primary="Reports" />
        </ListItem>
      </List>
    </MuiDrawer>
  );
};

export default Drawer;