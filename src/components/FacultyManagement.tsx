import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  AppBar,
  Toolbar,
  Avatar,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  ArrowBack,
  Person,
  Search,
  FilterList,
} from '@mui/icons-material';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, onSnapshot, Unsubscribe } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { initializeUserData, checkUserHasData } from '../utils/userDataManager';
import { generateSampleFaculty } from '../utils/sampleFacultyGenerator';

interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  specialization: string;
  phone?: string;
  experience?: number;
  subjects?: string[];
}

interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
}

interface FacultyManagementProps {
  onBack: () => void;
}

const FacultyManagement: React.FC<FacultyManagementProps> = ({ onBack }) => {
  const { currentUser } = useAuth();
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [open, setOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [unsubscribeFaculties, setUnsubscribeFaculties] = useState<Unsubscribe | null>(null);
  const [unsubscribeDepartments, setUnsubscribeDepartments] = useState<Unsubscribe | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    specialization: '',
  });

  const setupFacultiesListener = useCallback(() => {
    if (!currentUser?.email) {
      console.log('No user email available for faculties listener');
      return;
    }
    
    console.log('Setting up real-time faculties listener for:', currentUser.email);
    
    // Clear existing listener
    if (unsubscribeFaculties) {
      unsubscribeFaculties();
    }
    
    const facultiesRef = collection(db, 'users', currentUser.email, 'faculties');
    const unsubscribe = onSnapshot(facultiesRef, (querySnapshot) => {
      const facultyList: Faculty[] = [];
      const seenEmails = new Set<string>();
      
      querySnapshot.forEach((doc) => {
        const facultyData = { id: doc.id, ...doc.data() } as Faculty;
        console.log('Real-time faculty data:', facultyData);
        // Remove duplicates based on email
        if (facultyData.email && !seenEmails.has(facultyData.email)) {
          seenEmails.add(facultyData.email);
          facultyList.push(facultyData);
        }
      });
      
      console.log('Real-time faculties loaded:', facultyList.length);
      setFaculties(facultyList);
    }, (error) => {
      console.error('Error in faculties listener:', error);
    });
    
    setUnsubscribeFaculties(() => unsubscribe);
  }, [currentUser, unsubscribeFaculties]);

  const setupDepartmentsListener = useCallback(() => {
    if (!currentUser?.email) {
      console.log('No user email for departments listener');
      return;
    }
    
    console.log('Setting up real-time departments listener for:', currentUser.email);
    
    // Clear existing listener
    if (unsubscribeDepartments) {
      unsubscribeDepartments();
    }
    
    const departmentsRef = collection(db, 'users', currentUser.email, 'departments');
    const unsubscribe = onSnapshot(departmentsRef, (querySnapshot) => {
      const departmentList: Department[] = [];
      const seenNames = new Set<string>();
      
      querySnapshot.forEach((doc) => {
        const deptData = { id: doc.id, ...doc.data() } as Department;
        console.log('Real-time department data:', deptData);
        // Remove duplicates based on name
        if (deptData.name && !seenNames.has(deptData.name)) {
          seenNames.add(deptData.name);
          departmentList.push(deptData);
        }
      });
      
      // Sort departments alphabetically
      departmentList.sort((a, b) => a.name.localeCompare(b.name));
      setDepartments(departmentList);
      console.log('Real-time departments loaded:', departmentList);
    }, (error) => {
      console.error('Error in departments listener:', error);
    });
    
    setUnsubscribeDepartments(() => unsubscribe);
  }, [currentUser, unsubscribeDepartments]);

  // Legacy fetch functions (kept for manual refresh if needed)
  const fetchFaculties = useCallback(async () => {
    if (!currentUser?.email) {
      console.log('No user email available');
      return;
    }
    
    console.log('Fetching faculties for user:', currentUser.email);
    try {
      const querySnapshot = await getDocs(collection(db, 'users', currentUser.email, 'faculties'));
      const facultyList: Faculty[] = [];
      const seenEmails = new Set<string>();
      
      querySnapshot.forEach((doc) => {
        const facultyData = { id: doc.id, ...doc.data() } as Faculty;
        console.log('Faculty data:', facultyData);
        // Remove duplicates based on email
        if (facultyData.email && !seenEmails.has(facultyData.email)) {
          seenEmails.add(facultyData.email);
          facultyList.push(facultyData);
        }
      });
      setFaculties(facultyList);
    } catch (error) {
      console.error('Error fetching faculties:', error);
    }
  }, [currentUser]);

  const fetchDepartments = useCallback(async () => {
    if (!currentUser?.email) {
      console.log('No user email for departments');
      return;
    }
    
    console.log('Fetching departments for user:', currentUser.email);
    try {
      const querySnapshot = await getDocs(collection(db, 'users', currentUser.email, 'departments'));
      const departmentList: Department[] = [];
      const seenNames = new Set<string>();
      
      querySnapshot.forEach((doc) => {
        const deptData = { id: doc.id, ...doc.data() } as Department;
        console.log('Department data:', deptData);
        // Remove duplicates based on name
        if (deptData.name && !seenNames.has(deptData.name)) {
          seenNames.add(deptData.name);
          departmentList.push(deptData);
        }
      });
      
      // Sort departments alphabetically
      departmentList.sort((a, b) => a.name.localeCompare(b.name));
      setDepartments(departmentList);
      console.log('Departments loaded:', departmentList);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  }, [currentUser]);

  // Real-time data loading with onSnapshot + auto-initialization
  useEffect(() => {
    if (!currentUser?.email) {
      console.log('❌ No user email, skipping data loading');
      setFaculties([]);
      setDepartments([]);
      return;
    }

    console.log('👤 Setting up data for user:', currentUser.email);
    
    // Auto-initialize data for new users
    const autoInitialize = async () => {
      if (!currentUser?.email) return;
      
      try {
        const hasData = await checkUserHasData(currentUser.email);
        if (!hasData) {
          console.log('🆕 New user detected, auto-initializing data...');
          const initResult = await initializeUserData(currentUser.email);
          if (initResult.success && initResult.isNewUser) {
            console.log('✅ Auto-initialization successful for new user');
          }
        }
      } catch (error) {
        console.log('⚠️ Auto-initialization skipped:', error);
        // Continue with normal data loading even if auto-init fails
      }
    };
    
    // Run auto-initialization
    autoInitialize();
    
    // Set up real-time listeners
    const facultiesRef = collection(db, 'users', currentUser.email, 'faculties');
    const unsubscribeFaculties = onSnapshot(facultiesRef, (querySnapshot) => {
      const facultyList: Faculty[] = [];
      const seenEmails = new Set<string>();
      
      console.log('📡 Real-time faculty snapshot received. Document count:', querySnapshot.size);
      
      querySnapshot.forEach((doc) => {
        const facultyData = { id: doc.id, ...doc.data() } as Faculty;
        console.log('👨‍🏫 Faculty data received:', facultyData.name, facultyData.department);
        // Remove duplicates based on email
        if (facultyData.email && !seenEmails.has(facultyData.email)) {
          seenEmails.add(facultyData.email);
          facultyList.push(facultyData);
        }
      });
      
      console.log('✅ Total unique faculties loaded:', facultyList.length);
      console.log('📋 Faculty distribution:');
      const deptCounts = facultyList.reduce((acc, f) => {
        acc[f.department] = (acc[f.department] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      console.log(deptCounts);
      
      setFaculties(facultyList);
    }, (error) => {
      console.error('Error in faculties listener:', error);
    });
    
    // Set up departments listener
    const departmentsRef = collection(db, 'users', currentUser.email, 'departments');
    const unsubscribeDepartments = onSnapshot(departmentsRef, (querySnapshot) => {
      const departmentList: Department[] = [];
      const seenNames = new Set<string>();
      
      querySnapshot.forEach((doc) => {
        const deptData = { id: doc.id, ...doc.data() } as Department;
        console.log('Real-time department:', deptData);
        // Remove duplicates based on name
        if (deptData.name && !seenNames.has(deptData.name)) {
          seenNames.add(deptData.name);
          departmentList.push(deptData);
        }
      });
      
      // Sort departments alphabetically
      departmentList.sort((a, b) => a.name.localeCompare(b.name));
      setDepartments(departmentList);
      console.log('Real-time departments:', departmentList);
    }, (error) => {
      console.error('Error in departments listener:', error);
    });
    
    // Cleanup function
    return () => {
      unsubscribeFaculties();
      unsubscribeDepartments();
      console.log('Cleaned up real-time listeners');
    };
  }, [currentUser?.email]); // Only depend on currentUser.email

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingFaculty(null);
    setFormData({
      name: '',
      email: '',
      department: '',
      specialization: '',
    });
  };

  const handleEdit = (faculty: Faculty) => {
    setEditingFaculty(faculty);
    setFormData({
      name: faculty.name,
      email: faculty.email,
      department: faculty.department,
      specialization: faculty.specialization,
    });
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!currentUser?.email) return;
    try {
      await deleteDoc(doc(db, 'users', currentUser.email, 'faculties', id));
      fetchFaculties();
    } catch (error) {
      console.error('Error deleting faculty:', error);
    }
  };





  const handleSubmit = async () => {
    if (!currentUser?.email) return;
    
    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.department.trim() || !formData.specialization.trim()) {
      alert('Please fill in all required fields.');
      return;
    }
    
    try {
      if (editingFaculty) {
        await updateDoc(doc(db, 'users', currentUser.email, 'faculties', editingFaculty.id), formData);
      } else {
        await addDoc(collection(db, 'users', currentUser.email, 'faculties'), formData);
      }
      fetchFaculties();
      handleClose();
    } catch (error) {
      console.error('Error saving faculty:', error);
      alert('Error saving faculty. Please try again.');
    }
  };

  const handleGenerateSampleFaculty = async () => {
    if (!currentUser?.email) return;
    
    const result = await generateSampleFaculty(currentUser.email);
    if (result.success) {
      alert(`✅ ${result.message}`);
    } else {
      alert(`❌ ${result.message}`);
    }
  };

  // Filter faculties based on search query and department with enhanced search
  const filteredFaculties = faculties.filter(faculty => {
    if (!faculty) return false;
    
    const searchLower = searchQuery.toLowerCase().trim();
    const facultyName = faculty.name ? faculty.name.toLowerCase() : '';
    const facultyEmail = faculty.email ? faculty.email.toLowerCase() : '';
    const facultySpecialization = faculty.specialization ? faculty.specialization.toLowerCase() : '';
    const facultyDepartment = faculty.department ? faculty.department.toLowerCase() : '';
    
    const matchesSearch = searchLower === '' || 
                         facultyName.includes(searchLower) ||
                         facultyEmail.includes(searchLower) ||
                         facultySpecialization.includes(searchLower) ||
                         facultyDepartment.includes(searchLower);
    
    const matchesDepartment = selectedDepartment === '' || faculty.department === selectedDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          <IconButton color="inherit" onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Person sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Faculty Management
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
            Faculty Members ({filteredFaculties.length})
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpen}
            sx={{ borderRadius: 20, textTransform: 'none', fontWeight: 'bold' }}
          >
            Add New Faculty
          </Button>
        </Box>

        {/* Search and Filter Controls */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search by name, email, or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{ backgroundColor: 'white', borderRadius: 1 }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth sx={{ backgroundColor: 'white', borderRadius: 1 }}>
              <InputLabel>Filter by Department</InputLabel>
              <Select
                value={selectedDepartment}
                label="Filter by Department"
                onChange={(e) => setSelectedDepartment(e.target.value)}
                startAdornment={
                  <InputAdornment position="start">
                    <FilterList color="action" />
                  </InputAdornment>
                }
              >
                <MenuItem value="">
                  <em>All Departments</em>
                </MenuItem>
                {departments
                  .filter((dept, index, array) => 
                    array.findIndex(d => d.name === dept.name) === index
                  )
                  .map((dept) => (
                    <MenuItem key={dept.id} value={dept.name}>
                      {dept.name} ({dept.code})
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card elevation={3}>
              <CardContent>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>Name</strong></TableCell>
                        <TableCell><strong>Email</strong></TableCell>
                        <TableCell><strong>Department</strong></TableCell>
                        <TableCell><strong>Specialization</strong></TableCell>
                        <TableCell><strong>Actions</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredFaculties.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                            <Typography variant="h6" color="text.secondary">
                              {searchQuery || selectedDepartment ? 'No faculty members match your search criteria' : faculties.length === 0 ? 'No faculty members found - Click "Add New Faculty" or contact admin' : 'No faculty members match your criteria'}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                              {searchQuery || selectedDepartment ? 'Try adjusting your search or filter settings' : faculties.length === 0 ? '👋 New user? Start by adding faculty members manually, or they will be auto-created when you use other features' : 'Click "Add New Faculty" to get started'}
                            </Typography>
                            {faculties.length === 0 && !searchQuery && !selectedDepartment && (
                              <Button
                                variant="outlined"
                                color="primary"
                                onClick={handleGenerateSampleFaculty}
                                sx={{ mt: 2, textTransform: 'none' }}
                              >
                                🚀 Quick Start: Add Sample Faculty
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredFaculties.map((faculty) => (
                          <TableRow key={faculty.id} hover>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar sx={{ bgcolor: '#1976d2' }}>
                                  {faculty.name.charAt(0)}
                                </Avatar>
                                {faculty.name}
                              </Box>
                            </TableCell>
                            <TableCell>{faculty.email}</TableCell>
                            <TableCell>
                              <Chip label={faculty.department} size="small" color="primary" variant="outlined" />
                            </TableCell>
                            <TableCell>{faculty.specialization}</TableCell>
                            <TableCell>
                              <IconButton
                                onClick={() => handleEdit(faculty)}
                                color="primary"
                                size="small"
                              >
                                <Edit />
                              </IconButton>
                              <IconButton
                                onClick={() => handleDelete(faculty.id)}
                                color="error"
                                size="small"
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Add/Edit Dialog */}
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
          <DialogTitle>
            {editingFaculty ? 'Edit Faculty' : 'Add New Faculty'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth required>
                  <InputLabel>Department</InputLabel>
                  <Select
                    value={formData.department}
                    label="Department"
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  >
                    {departments.map((dept) => (
                      <MenuItem key={dept.id} value={dept.name}>
                        {dept.name} ({dept.code})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Specialization"
                  multiline
                  rows={3}
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  placeholder="e.g., Machine Learning, Database Systems, Network Security..."
                  required
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleClose}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingFaculty ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default FacultyManagement;