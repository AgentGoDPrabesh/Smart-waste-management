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
import { areaApi } from '../services/api';
import { Area, AreaStatus, UserRole } from '../types';

const AreaManagement: React.FC = () => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState<Area | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    coordinates: '',
    collectorId: '',
    status: AreaStatus.ACTIVE,
  });

  const { data: areas, isLoading } = useQuery({
    queryKey: ['areas'],
    queryFn: () => areaApi.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: areaApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas'] });
      setOpen(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Area> }) => areaApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas'] });
      setOpen(false);
      setSelectedArea(null);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: areaApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas'] });
    },
  });

  const resetForm = () => {
    setFormData({ name: '', coordinates: '', collectorId: '', status: AreaStatus.ACTIVE });
    setSelectedArea(null);
  };

  const handleOpen = (area?: Area) => {
    if (area) {
      setSelectedArea(area);
      setFormData({
        name: area.name,
        coordinates: area.coordinates || '',
        collectorId: area.collectorId?.toString() || '',
        status: area.status,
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
    const data: any = {
      name: formData.name,
      coordinates: formData.coordinates,
      status: formData.status,
    };
    if (formData.collectorId) {
      data.collectorId = parseInt(formData.collectorId);
    }

    if (selectedArea) {
      updateMutation.mutate({ id: selectedArea.id, data });
    } else {
      createMutation.mutate(data);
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
        <Typography variant="h4">Area Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
          Add Area
        </Button>
      </Box>

      <Grid container spacing={3}>
        {areas?.map((area) => (
          <Grid item xs={12} sm={6} md={4} key={area.id}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                  <Typography variant="h6">{area.name}</Typography>
                  <Chip
                    label={area.status}
                    color={area.status === AreaStatus.ACTIVE ? 'success' : 'default'}
                    size="small"
                  />
                </Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Collector: {area.collectorName || 'Not Assigned'}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Dustbins: {area.dustbinCount || 0}
                </Typography>
                <Box mt={2} display="flex" gap={1}>
                  <IconButton size="small" onClick={() => handleOpen(area)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton size="small" onClick={() => deleteMutation.mutate(area.id)}>
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedArea ? 'Edit Area' : 'Add Area'}</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Area Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              <InputLabel>Status</InputLabel>
              <Select
                value={formData.status}
                label="Status"
                onChange={(e) => setFormData({ ...formData, status: e.target.value as AreaStatus })}
              >
                <MenuItem value={AreaStatus.ACTIVE}>Active</MenuItem>
                <MenuItem value={AreaStatus.INACTIVE}>Inactive</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {selectedArea ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default AreaManagement;

