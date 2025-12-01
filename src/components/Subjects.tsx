import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Box,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  CardActions,
  Avatar,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  School,
  Save,
  Cancel,
} from '@mui/icons-material';
import { Subject } from '../types';

const SubjectManagement: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([
    {
      id: '1',
      name: 'Data Structures and Algorithms',
      code: 'CS101',
      description: 'Introduction to fundamental data structures and algorithms',
      credits: 4,
      color: '#4CAF50',
    },
    {
      id: '2',
      name: 'Database Management Systems',
      code: 'CS201',
      description: 'Design and implementation of database systems',
      credits: 3,
      color: '#2196F3',
    },
    {
      id: '3',
      name: 'Web Development',
      code: 'CS301',
      description: 'Modern web development technologies and frameworks',
      credits: 3,
      color: '#FF9800',
    },
  ]);

  const [open, setOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [formData, setFormData] = useState<Partial<Subject>>({
    name: '',
    code: '',
    description: '',
    credits: 3,
    color: '#4CAF50',
  });

  const colors = [
    '#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336',
    '#00BCD4', '#795548', '#607D8B', '#E91E63', '#3F51B5'
  ];

  const handleOpenDialog = (subject?: Subject) => {
    if (subject) {
      setEditingSubject(subject);
      setFormData(subject);
    } else {
      setEditingSubject(null);
      setFormData({
        name: '',
        code: '',
        description: '',
        credits: 3,
        color: '#4CAF50',
      });
    }
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setEditingSubject(null);
    setFormData({});
  };

  const handleSave = () => {
    const newSubject: Subject = {
      id: editingSubject?.id || Date.now().toString(),
      name: formData.name || '',
      code: formData.code || '',
      description: formData.description || '',
      credits: formData.credits || 3,
      color: formData.color || '#4CAF50',
    };

    if (editingSubject) {
      setSubjects(subjects.map(s => s.id === editingSubject.id ? newSubject : s));
    } else {
      setSubjects([...subjects, newSubject]);
    }
    handleCloseDialog();
  };

  const handleDelete = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Subject Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
          size="large"
          sx={{ borderRadius: 2 }}
        >
          Add Subject
        </Button>
      </Box>

      {/* Subject Cards */}
      <Grid container spacing={3} mb={4}>
        {subjects.map((subject) => (
          <Grid item xs={12} md={6} lg={4} key={subject.id}>
            <Card elevation={3} sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar
                    sx={{ 
                      bgcolor: subject.color, 
                      mr: 2, 
                      width: 40, 
                      height: 40 
                    }}
                  >
                    <School />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="h3" fontWeight="bold">
                      {subject.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {subject.code}
                    </Typography>
                  </Box>
                </Box>
                
                <Typography variant="body2" color="text.secondary" mb={2}>
                  {subject.description}
                </Typography>
                
                <Chip 
                  label={`${subject.credits} Credits`} 
                  size="small" 
                  variant="outlined"
                  sx={{ fontWeight: 'bold' }}
                />
              </CardContent>
              
              <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
                <IconButton 
                  onClick={() => handleOpenDialog(subject)}
                  size="small"
                  sx={{ color: 'primary.main' }}
                >
                  <Edit />
                </IconButton>
                <IconButton 
                  onClick={() => handleDelete(subject.id)}
                  size="small"
                  sx={{ color: 'error.main' }}
                >
                  <Delete />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingSubject ? 'Edit Subject' : 'Add New Subject'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Subject Name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Subject Code"
                value={formData.code || ''}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Credits"
                type="number"
                value={formData.credits || 3}
                onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) })}
                variant="outlined"
                inputProps={{ min: 1, max: 6 }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                variant="outlined"
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Color</InputLabel>
                <Select
                  value={formData.color || '#4CAF50'}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                >
                  {colors.map((color) => (
                    <MenuItem key={color} value={color}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Box
                          width={20}
                          height={20}
                          borderRadius="50%"
                          bgcolor={color}
                          border="1px solid #ddd"
                        />
                        {color}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={handleCloseDialog} 
            startIcon={<Cancel />}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSave} 
            startIcon={<Save />}
            variant="contained"
          >
            {editingSubject ? 'Update' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SubjectManagement;