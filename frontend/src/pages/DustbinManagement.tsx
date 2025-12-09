import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  LinearProgress,
  TextField,
  Typography,
  Chip,
  IconButton,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { dustbinApi, areaApi } from '../services/api';
import { Dustbin, DustbinStatus } from '../types';

const DustbinManagement: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [selectedDustbin, setSelectedDustbin] = useState<Dustbin | null>(null);
  const [formData, setFormData] = useState({
    location: '',
    coordinates: '',
    areaId: '',
    capacity: 100,
  });

  const { data: dustbins, isLoading } = useQuery({
    queryKey: ['dustbins', user?.userId],
    queryFn: () => {
      if (user?.role === 'GARBAGE_COLLECTOR') {
        return dustbinApi.getAll(undefined, user.userId);
      }
      return dustbinApi.getAll();
    },
  });

  const { data: areas } = useQuery({
    queryKey: ['areas'],
    queryFn: () => areaApi.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: dustbinApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dustbins'] });
      setOpen(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Dustbin> }) => dustbinApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dustbins'] });
      setOpen(false);
      setSelectedDustbin(null);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: dustbinApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dustbins'] });
    },
  });

  const resetForm = () => {
    setFormData({ location: '', coordinates: '', areaId: '', capacity: 100 });
    setSelectedDustbin(null);
  };

  const handleOpen = (dustbin?: Dustbin) => {
    if (dustbin) {
      setSelectedDustbin(dustbin);
      setFormData({
        location: dustbin.location,
        coordinates: dustbin.coordinates || '',
        areaId: dustbin.areaId.toString(),
        capacity: dustbin.capacity,
      });
    } else {
      resetForm();
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const handleSubmit = () => {
    const data = {
      location: formData.location,
      coordinates: formData.coordinates,
      areaId: parseInt(formData.areaId),
      capacity: formData.capacity,
    };

    if (selectedDustbin) {
      updateMutation.mutate({ id: selectedDustbin.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const getStatusColor = (status: DustbinStatus) => {
    switch (status) {
      case DustbinStatus.ACTIVE:
        return 'success';
      case DustbinStatus.FULL:
        return 'error';
      case DustbinStatus.MAINTENANCE:
        return 'warning';
      default:
        return 'default';
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Dustbin Management</Typography>
        {(user?.role === 'ADMIN' || user?.role === 'CITY_MANAGER') && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
            Add Dustbin
          </Button>
        )}
      </Box>

      <Grid container spacing={3}>
        {dustbins?.map((dustbin) => (
          <Grid item xs={12} sm={6} md={4} key={dustbin.id}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                  <Typography variant="h6">{dustbin.location}</Typography>
                  <Chip label={dustbin.status} color={getStatusColor(dustbin.status) as any} size="small" />
                </Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Area: {dustbin.areaName || 'N/A'}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Level: {dustbin.levelPercentage.toFixed(1)}%
                </Typography>
                <Box mt={2}>
                  <LinearProgress
                    variant="determinate"
                    value={dustbin.levelPercentage}
                    color={dustbin.levelPercentage >= 90 ? 'error' : dustbin.levelPercentage >= 70 ? 'warning' : 'success'}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
                {(user?.role === 'ADMIN' || user?.role === 'CITY_MANAGER') && (
                  <Box mt={2} display="flex" gap={1}>
                    <IconButton size="small" onClick={() => handleOpen(dustbin)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton size="small" onClick={() => deleteMutation.mutate(dustbin.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedDustbin ? 'Edit Dustbin' : 'Add Dustbin'}</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Coordinates"
              value={formData.coordinates}
              onChange={(e) => setFormData({ ...formData, coordinates: e.target.value })}
              margin="normal"
              placeholder="lat,lng"
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Area</InputLabel>
              <Select
                value={formData.areaId}
                label="Area"
                onChange={(e) => setFormData({ ...formData, areaId: e.target.value })}
              >
                {areas?.map((area) => (
                  <MenuItem key={area.id} value={area.id.toString()}>
                    {area.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Capacity (Liters)"
              type="number"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: parseFloat(e.target.value) })}
              margin="normal"
              required
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {selectedDustbin ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default DustbinManagement;


