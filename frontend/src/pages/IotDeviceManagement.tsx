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
  Alert,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import Layout from '../components/Layout';
import { iotApi } from '../services/api';
import { DeviceStatus } from '../types';

const IotDeviceManagement: React.FC = () => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [deviceId, setDeviceId] = useState('');
  const [newDevice, setNewDevice] = useState<{ deviceId: string; apiKey: string } | null>(null);

  const { data: devices, isLoading } = useQuery({
    queryKey: ['iot-devices'],
    queryFn: () => iotApi.getAllDevices(),
  });

  const registerMutation = useMutation({
    mutationFn: iotApi.registerDevice,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['iot-devices'] });
      setNewDevice(data);
      setOpen(false);
      setDeviceId('');
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) => iotApi.updateDeviceStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['iot-devices'] });
    },
  });

  const handleRegister = () => {
    registerMutation.mutate(deviceId);
  };

  const getStatusColor = (status: DeviceStatus) => {
    switch (status) {
      case DeviceStatus.ACTIVE:
        return 'success';
      case DeviceStatus.OFFLINE:
        return 'error';
      case DeviceStatus.MAINTENANCE:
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
        <Typography variant="h4">IoT Device Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
          Register Device
        </Button>
      </Box>

      {newDevice && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setNewDevice(null)}>
          Device registered successfully! Device ID: {newDevice.deviceId}, API Key: {newDevice.apiKey}
        </Alert>
      )}

      <Grid container spacing={3}>
        {devices?.map((device) => (
          <Grid item xs={12} sm={6} md={4} key={device.id}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                  <Typography variant="h6">{device.deviceId}</Typography>
                  <Chip
                    label={device.status}
                    color={getStatusColor(device.status) as any}
                    size="small"
                  />
                </Box>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  API Key: {device.apiKey.substring(0, 20)}...
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Last Seen: {device.lastSeen ? new Date(device.lastSeen).toLocaleString() : 'Never'}
                </Typography>
                <FormControl fullWidth margin="normal" size="small">
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={device.status}
                    label="Status"
                    onChange={(e) =>
                      updateStatusMutation.mutate({ id: device.id, status: e.target.value })
                    }
                  >
                    <MenuItem value={DeviceStatus.ACTIVE}>Active</MenuItem>
                    <MenuItem value={DeviceStatus.INACTIVE}>Inactive</MenuItem>
                    <MenuItem value={DeviceStatus.OFFLINE}>Offline</MenuItem>
                    <MenuItem value={DeviceStatus.MAINTENANCE}>Maintenance</MenuItem>
                  </Select>
                </FormControl>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Register New IoT Device</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Device ID"
              value={deviceId}
              onChange={(e) => setDeviceId(e.target.value)}
              margin="normal"
              required
              placeholder="e.g., DEVICE-001"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleRegister} variant="contained" disabled={!deviceId}>
            Register
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default IotDeviceManagement;


