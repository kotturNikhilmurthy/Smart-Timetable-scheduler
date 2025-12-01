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
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  ArrowBack,
  Room,
} from '@mui/icons-material';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

interface Classroom {
  id: string;
  name: string;
  capacity: number;
  type: string;
  building: string;
  floor: string;
  equipment: string;
  isAvailable: boolean;
}

interface TimetableEntry {
  id: string;
  day: string;
  timeSlot: string;
  subject: string;
  faculty: string;
  classroom: string;
  section: string;
}

interface SavedTimetable {
  id: string;
  name: string;
  schedule: TimetableEntry[];
  description: string;
  savedAt: any;
}

interface ClassroomManagementProps {
  onBack: () => void;
}

const ClassroomManagement: React.FC<ClassroomManagementProps> = ({ onBack }) => {
  const { currentUser } = useAuth();
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [occupiedClassrooms, setOccupiedClassrooms] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState(false);
  const [editingClassroom, setEditingClassroom] = useState<Classroom | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    capacity: '',
    type: '',
    building: '',
    floor: '',
    equipment: '',
    isAvailable: true,
  });

  const roomTypes = ['Lecture Hall', 'Laboratory', 'Seminar Room', 'Conference Room', 'Auditorium'];
  const buildings = ['Main Building', 'Science Block', 'Engineering Block', 'Arts Block', 'Admin Block'];

  const checkOccupiedClassrooms = useCallback(async () => {
    if (!currentUser?.email) return;
    try {
      const timetablesSnapshot = await getDocs(collection(db, 'users', currentUser.email, 'timetables'));
      const occupied = new Set<string>();
      
      timetablesSnapshot.forEach((doc) => {
        const timetable = doc.data() as SavedTimetable;
        if (timetable.schedule && Array.isArray(timetable.schedule)) {
          timetable.schedule.forEach((entry: TimetableEntry) => {
            if (entry.classroom && entry.classroom.trim() !== '') {
              occupied.add(entry.classroom);
            }
          });
        }
      });
      
      setOccupiedClassrooms(occupied);
    } catch (error) {
      console.error('Error checking occupied classrooms:', error);
    }
  }, [currentUser]);

  const fetchClassrooms = useCallback(async () => {
    if (!currentUser?.email) return;
    try {
      const querySnapshot = await getDocs(collection(db, 'users', currentUser.email, 'classrooms'));
      const classroomList: Classroom[] = [];
      querySnapshot.forEach((doc) => {
        classroomList.push({ id: doc.id, ...doc.data() } as Classroom);
      });
      setClassrooms(classroomList);
      // Also check occupied classrooms when fetching classrooms
      await checkOccupiedClassrooms();
    } catch (error) {
      console.error('Error fetching classrooms:', error);
    }
  }, [currentUser, checkOccupiedClassrooms]);

  useEffect(() => {
    fetchClassrooms();
  }, [fetchClassrooms]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingClassroom(null);
    setFormData({
      name: '',
      capacity: '',
      type: '',
      building: '',
      floor: '',
      equipment: '',
      isAvailable: true,
    });
  };

  const handleEdit = (classroom: Classroom) => {
    setEditingClassroom(classroom);
    setFormData({
      name: classroom.name,
      capacity: classroom.capacity.toString(),
      type: classroom.type,
      building: classroom.building,
      floor: classroom.floor,
      equipment: classroom.equipment,
      isAvailable: classroom.isAvailable,
    });
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!currentUser?.email) return;
    try {
      await deleteDoc(doc(db, 'users', currentUser.email, 'classrooms', id));
      fetchClassrooms();
    } catch (error) {
      console.error('Error deleting classroom:', error);
    }
  };

  const handleSubmit = async () => {
    if (!currentUser?.email) return;
    try {
      const submitData = {
        ...formData,
        capacity: parseInt(formData.capacity),
      };
      
      if (editingClassroom) {
        await updateDoc(doc(db, 'users', currentUser.email, 'classrooms', editingClassroom.id), submitData);
      } else {
        await addDoc(collection(db, 'users', currentUser.email, 'classrooms'), submitData);
      }
      fetchClassrooms();
      handleClose();
    } catch (error) {
      console.error('Error saving classroom:', error);
    }
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          <IconButton color="inherit" onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Room sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Classroom Management
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
            Classrooms
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpen}
            sx={{ borderRadius: 20, textTransform: 'none', fontWeight: 'bold' }}
          >
            Add New Classroom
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
                        <TableCell><strong>Room Name</strong></TableCell>
                        <TableCell><strong>Type</strong></TableCell>
                        <TableCell><strong>Capacity</strong></TableCell>
                        <TableCell><strong>Building</strong></TableCell>
                        <TableCell><strong>Floor</strong></TableCell>
                        <TableCell><strong>Equipment</strong></TableCell>
                        <TableCell><strong>Status</strong></TableCell>
                        <TableCell><strong>Actions</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {classrooms.map((classroom) => (
                        <TableRow key={classroom.id} hover>
                          <TableCell sx={{ fontWeight: 'bold' }}>{classroom.name}</TableCell>
                          <TableCell>
                            <Chip label={classroom.type} size="small" />
                          </TableCell>
                          <TableCell>{classroom.capacity}</TableCell>
                          <TableCell>{classroom.building}</TableCell>
                          <TableCell>{classroom.floor}</TableCell>
                          <TableCell>{classroom.equipment}</TableCell>
                          <TableCell>
                            <Chip
                              label={occupiedClassrooms.has(classroom.name) ? 'Occupied' : 'Available'}
                              color={occupiedClassrooms.has(classroom.name) ? 'error' : 'success'}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <IconButton
                              onClick={() => handleEdit(classroom)}
                              color="primary"
                              size="small"
                            >
                              <Edit />
                            </IconButton>
                            <IconButton
                              onClick={() => handleDelete(classroom.id)}
                              color="error"
                              size="small"
                            >
                              <Delete />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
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
            {editingClassroom ? 'Edit Classroom' : 'Add New Classroom'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Room Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Room Type</InputLabel>
                  <Select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    label="Room Type"
                  >
                    {roomTypes.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Building</InputLabel>
                  <Select
                    value={formData.building}
                    onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                    label="Building"
                  >
                    {buildings.map((building) => (
                      <MenuItem key={building} value={building}>
                        {building}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Floor"
                  value={formData.floor}
                  onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Availability</InputLabel>
                  <Select
                    value={formData.isAvailable ? 'true' : 'false'}
                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.value === 'true' })}
                    label="Availability"
                  >
                    <MenuItem value="true">Available</MenuItem>
                    <MenuItem value="false">Occupied</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Equipment"
                  multiline
                  rows={3}
                  value={formData.equipment}
                  onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                  placeholder="List available equipment (projector, whiteboard, computers, etc.)"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleClose}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingClassroom ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default ClassroomManagement;