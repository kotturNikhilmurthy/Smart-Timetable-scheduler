import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  PlayArrow,
  CheckCircle,
  School,
  Person,
  Room,
  Class,
  Business,
  Schedule
} from '@mui/icons-material';
import { seedEngineeringData } from '../utils/seedEngineeringData';
import { useAuth } from '../contexts/AuthContext';

const EngineeringDataSeeder: React.FC = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSeedData = async () => {
    if (!currentUser?.email) {
      setResult({
        success: false,
        message: 'Authentication required. Please log in first.'
      });
      return;
    }
    
    setLoading(true);
    try {
      const seedResult = await seedEngineeringData(currentUser.email);
      setResult(seedResult);
    } catch (error) {
      setResult({
        success: false,
        message: 'Failed to seed engineering data: ' + error
      });
    } finally {
      setLoading(false);
    }
  };

  const dataOverview = [
    { icon: <Business />, text: '3 Engineering Departments (CSE, ECE, AIDS)', color: '#1976d2' },
    { icon: <School />, text: '20 Subjects (Each taught by 2 faculty)', color: '#388e3c' },
    { icon: <Person />, text: '20 Specialized Faculty Members', color: '#f57c00' },
    { icon: <Room />, text: '12 Classrooms, Labs & Lecture Halls', color: '#7b1fa2' },
    { icon: <Class />, text: '10 Student Sections (Semesters 3-5)', color: '#c2185b' },
    { icon: <Schedule />, text: 'Engineering Time Schedule', color: '#5d4037' }
  ];

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto', mt: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', color: '#1976d2', mb: 4 }}>
        🎓 Engineering Data Seeder
      </Typography>

      <Card sx={{ mb: 3, bgcolor: '#e3f2fd' }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ color: '#1976d2' }}>
            Ready to populate {currentUser?.email || 'your account'} with engineering data! 🚀
          </Typography>
          <Typography variant="body2">
            This will add comprehensive data for CSE, ECE, and AIDS departments with realistic faculty assignments.
          </Typography>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>📊 What will be added:</Typography>
          <List>
            {dataOverview.map((item, index) => (
              <ListItem key={index}>
                <ListItemIcon sx={{ color: item.color }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {!result && (
        <Card>
          <CardContent sx={{ textAlign: 'center' }}>
            <Button
              variant="contained"
              size="large"
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PlayArrow />}
              onClick={handleSeedData}
              disabled={loading}
              sx={{ py: 2, px: 4, fontSize: '1.2rem' }}
            >
              {loading ? 'Adding Engineering Data...' : 'Seed Engineering Data to Firestore'}
            </Button>
          </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardContent>
            <Alert 
              severity={result.success ? 'success' : 'error'}
              icon={result.success ? <CheckCircle /> : undefined}
            >
              <Typography variant="h6">
                {result.success ? '🎉 Data Added Successfully!' : '❌ Error'}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, whiteSpace: 'pre-line' }}>
                {result.message}
              </Typography>
            </Alert>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default EngineeringDataSeeder;