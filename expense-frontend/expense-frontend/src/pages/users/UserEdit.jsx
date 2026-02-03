import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const UserEdit = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Edit User
      </Typography>
      <Typography variant="body1" color="textSecondary" mb={4}>
        Update user information and permissions.
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Edit User Form
          </Typography>
          <Typography variant="body2" color="textSecondary">
            User editing form will be implemented here with pre-populated data and update functionality.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default UserEdit; 