import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Grid, Card, CardContent, Typography, Box, CircularProgress } from '@mui/material';
import {
  Delete as DeleteIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { dustbinApi, notificationApi, areaApi } from '../services/api';
import { DustbinStatus, NotificationStatus } from '../types';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalDustbins: 0,
    fullDustbins: 0,
    activeDustbins: 0,
    pendingNotifications: 0,
    totalAreas: 0,
  });

  const { data: dustbins, isLoading: dustbinsLoading } = useQuery({
    queryKey: ['dustbins', user?.userId],
    queryFn: () => {
      if (user?.role === 'GARBAGE_COLLECTOR') {
        return dustbinApi.getAll(undefined, user.userId);
      }
      return dustbinApi.getAll();
    },
  });

  const { data: notifications, isLoading: notificationsLoading } = useQuery({
    queryKey: ['notifications', user?.userId],
    queryFn: () => {
      if (user?.role === 'GARBAGE_COLLECTOR') {
        return notificationApi.getPending(user.userId);
      }
      return notificationApi.getAll();
    },
  });

  const { data: areas, isLoading: areasLoading } = useQuery({
    queryKey: ['areas'],
    queryFn: () => areaApi.getAll(),
    enabled: user?.role === 'ADMIN' || user?.role === 'CITY_MANAGER',
  });

  useEffect(() => {
    if (dustbins) {
      setStats((prev) => ({
        ...prev,
        totalDustbins: dustbins.length,
        fullDustbins: dustbins.filter((d) => d.status === DustbinStatus.FULL).length,
        activeDustbins: dustbins.filter((d) => d.status === DustbinStatus.ACTIVE).length,
      }));
    }
    if (notifications) {
      setStats((prev) => ({
        ...prev,
        pendingNotifications: notifications.filter((n) => n.status === NotificationStatus.PENDING).length,
      }));
    }
    if (areas) {
      setStats((prev) => ({
        ...prev,
        totalAreas: areas.length,
      }));
    }
  }, [dustbins, notifications, areas]);

  if (dustbinsLoading || notificationsLoading || areasLoading) {
    return (
      <Layout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  const statCards = [
    {
      title: 'Total Dustbins',
      value: stats.totalDustbins,
      icon: <DeleteIcon sx={{ fontSize: 40 }} />,
      color: '#1976d2',
    },
    {
      title: 'Full Dustbins',
      value: stats.fullDustbins,
      icon: <WarningIcon sx={{ fontSize: 40 }} />,
      color: '#d32f2f',
    },
    {
      title: 'Active Dustbins',
      value: stats.activeDustbins,
      icon: <CheckCircleIcon sx={{ fontSize: 40 }} />,
      color: '#2e7d32',
    },
    {
      title: 'Pending Notifications',
      value: stats.pendingNotifications,
      icon: <WarningIcon sx={{ fontSize: 40 }} />,
      color: '#ed6c02',
    },
  ];

  if (user?.role === 'ADMIN' || user?.role === 'CITY_MANAGER') {
    statCards.push({
      title: 'Total Areas',
      value: stats.totalAreas,
      icon: <LocationIcon sx={{ fontSize: 40 }} />,
      color: '#9c27b0',
    });
  }

  return (
    <Layout>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="textSecondary" gutterBottom sx={{ mb: 3 }}>
        Welcome, {user?.name}
      </Typography>
      <Grid container spacing={3}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography color="textSecondary" gutterBottom variant="body2">
                      {card.title}
                    </Typography>
                    <Typography variant="h4">{card.value}</Typography>
                  </Box>
                  <Box sx={{ color: card.color }}>{card.icon}</Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
};

export default Dashboard;


