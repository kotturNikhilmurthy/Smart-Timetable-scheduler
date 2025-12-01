import React from 'react';
import { Button, Box, Typography } from '@mui/material';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

const FirebaseTest: React.FC = () => {
  const { currentUser } = useAuth();

  const testFirestore = async () => {
    if (!currentUser?.email) {
      console.log('No user logged in');
      alert('Please login first');
      return;
    }

    console.log('Testing Firestore with user:', currentUser.email);
    
    try {
      // Test writing to Firestore
      const testData = {
        name: 'Test Subject',
        code: 'TEST101',
        credits: 3,
        color: '#2196F3',
        timestamp: new Date()
      };

      console.log('Attempting to write:', testData);
      const docRef = await addDoc(collection(db, 'users', currentUser.email, 'subjects'), testData);
      console.log('SUCCESS! Document written with ID: ', docRef.id);
      alert('SUCCESS! Data saved to Firebase. Check console for details.');
    } catch (error) {
      console.error('FAILED to write to Firestore:', error);
      alert('FAILED! Check console for error details.');
    }
  };

  return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>Firebase Test</Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Current User: {currentUser?.email || 'Not logged in'}
      </Typography>
      <Button variant="contained" onClick={testFirestore} size="large">
        Test Firebase Write
      </Button>
    </Box>
  );
};

export default FirebaseTest;