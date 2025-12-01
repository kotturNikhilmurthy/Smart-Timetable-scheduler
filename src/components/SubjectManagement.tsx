import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Chip,
  IconButton,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Save,
  Cancel,
  School,
  ArrowBack,
} from '@mui/icons-material';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

interface Subject {
  id: string;
  name: string;
  code: string;
  description: string;
  credits: number;
  color: string;
}

interface SubjectManagementProps {
  onBack: () => void;
}

const SubjectManagement: React.FC<SubjectManagementProps> = ({ onBack }) => {
  const { currentUser } = useAuth();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [open, setOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    credits: 3,
    color: '#2196F3',
  });

  const predefinedColors = [
    '#2196F3', '#4CAF50', '#FF9800', '#9C27B0',
    '#F44336', '#00BCD4', '#FFEB3B', '#795548',
    '#607D8B', '#E91E63', '#3F51B5', '#FFC107',
  ];

  const fetchSubjects = useCallback(async () => {
    if (!currentUser?.email) {
      console.log('No user email found:', currentUser);
      return;
    }
    console.log('Fetching subjects for user:', currentUser.email);
    try {
      const querySnapshot = await getDocs(collection(db, 'users', currentUser.email, 'subjects'));
      const subjectList: Subject[] = [];
      querySnapshot.forEach((doc) => {
        subjectList.push({ id: doc.id, ...doc.data() } as Subject);
      });
      console.log('Fetched subjects:', subjectList);
      setSubjects(subjectList);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchSubjects();
  }, [fetchSubjects]);

  const handleOpen = (subject?: Subject) => {
    if (subject) {
      setEditingSubject(subject);
      setFormData({
        name: subject.name,
        code: subject.code,
        description: subject.description || '',
        credits: subject.credits,
        color: subject.color,
      });
    } else {
      setEditingSubject(null);
      setFormData({
        name: '',
        code: '',
        description: '',
        credits: 3,
        color: '#2196F3',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingSubject(null);
  };

  const handleSave = async () => {
    if (!currentUser?.email) {
      console.log('No user email for saving:', currentUser);
      return;
    }
    console.log('Saving subject for user:', currentUser.email, 'Data:', formData);
    try {
      if (editingSubject) {
        await updateDoc(doc(db, 'users', currentUser.email, 'subjects', editingSubject.id), formData);
        console.log('Subject updated successfully');
      } else {
        const docRef = await addDoc(collection(db, 'users', currentUser.email, 'subjects'), formData);
        console.log('Subject added successfully with ID:', docRef.id);
      }
      fetchSubjects();
      handleClose();
    } catch (error) {
      console.error('Error saving subject:', error);
    }
  };

  const handleDelete = async (subjectId: string) => {
    if (!currentUser?.email) return;
    try {
      await deleteDoc(doc(db, 'users', currentUser.email, 'subjects', subjectId));
      fetchSubjects();
    } catch (error) {
      console.error('Error deleting subject:', error);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          <IconButton color="inherit" onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <School sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Subject Management
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
            Academic Subjects
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpen()}
            sx={{ borderRadius: 20, textTransform: 'none', fontWeight: 'bold' }}
          >
            Add New Subject
          </Button>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card elevation={3}>
              <CardContent>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>Subject Code</strong></TableCell>
                        <TableCell><strong>Subject Name</strong></TableCell>
                        <TableCell><strong>Credits</strong></TableCell>
                        <TableCell><strong>Description</strong></TableCell>
                        <TableCell align="center"><strong>Actions</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {subjects.map((subject) => (
                        <TableRow key={subject.id} hover>
                          <TableCell>
                            <Chip
                              label={subject.code}
                              sx={{
                                backgroundColor: subject.color,
                                color: 'white',
                                fontWeight: 'bold',
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                              {subject.name}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={`${subject.credits} Credits`}
                              variant="outlined"
                              size="small"
                            />
                          </TableCell>
                          <TableCell sx={{ maxWidth: 300 }}>
                            <Typography variant="body2" color="text.secondary">
                              {subject.description || 'No description available'}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <IconButton
                              onClick={() => handleOpen(subject)}
                              color="primary"
                              size="small"
                            >
                              <Edit />
                            </IconButton>
                            <IconButton
                              onClick={() => handleDelete(subject.id)}
                              color="error"
                              size="small"
                            >
                              <Delete />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                      {subjects.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                            <Typography variant="h6" color="text.secondary">
                              No subjects added yet
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                              Click "Add New Subject" to create your first subject
                            </Typography>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Add/Edit Subject Dialog */}
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
          <DialogTitle>
            {editingSubject ? 'Edit Subject' : 'Add New Subject'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Subject Code"
                  value={formData.code}
                  onChange={(e) => handleInputChange('code', e.target.value)}
                  placeholder="e.g., CS201"
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Credits</InputLabel>
                  <Select
                    value={formData.credits}
                    label="Credits"
                    onChange={(e) => handleInputChange('credits', e.target.value)}
                  >
                    {[1, 2, 3, 4, 5, 6].map(credit => (
                      <MenuItem key={credit} value={credit}>{credit}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Subject Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Data Structures and Algorithms"
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  multiline
                  rows={3}
                  placeholder="Brief description of the subject"
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Select Color
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {predefinedColors.map((color) => (
                    <Box
                      key={color}
                      onClick={() => handleInputChange('color', color)}
                      sx={{
                        width: 40,
                        height: 40,
                        backgroundColor: color,
                        borderRadius: '50%',
                        cursor: 'pointer',
                        border: formData.color === color ? '3px solid #000' : '2px solid #ddd',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'scale(1.1)',
                        },
                      }}
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={handleClose} startIcon={<Cancel />}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              variant="contained"
              startIcon={<Save />}
              disabled={!formData.name || !formData.code}
            >
              {editingSubject ? 'Update' : 'Add'} Subject
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default SubjectManagement;