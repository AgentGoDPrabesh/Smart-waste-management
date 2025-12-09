import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Typography,
  Chip,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';
import { CheckCircle as CheckCircleIcon, Warning as WarningIcon } from '@mui/icons-material';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { notificationApi } from '../services/api';
import { NotificationStatus } from '../types';

const NotificationCenter: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: notifications, isLoading } = useQuery({
    queryKey: ['notifications', user?.userId],
    queryFn: () => {
      if (user?.role === 'GARBAGE_COLLECTOR') {
        return notificationApi.getAll(user.userId);
      }
      return notificationApi.getAll();
    },
  });

  const markAsReadMutation = useMutation({
    mutationFn: notificationApi.markAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const markAsResolvedMutation = useMutation({
    mutationFn: notificationApi.markAsResolved,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      queryClient.invalidateQueries({ queryKey: ['dustbins'] });
    },
  });

  const getStatusColor = (status: NotificationStatus) => {
    switch (status) {
      case NotificationStatus.PENDING:
        return 'error';
      case NotificationStatus.READ:
        return 'warning';
      case NotificationStatus.RESOLVED:
        return 'success';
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

  const pendingNotifications = notifications?.filter((n) => n.status === NotificationStatus.PENDING) || [];
  const otherNotifications = notifications?.filter((n) => n.status !== NotificationStatus.PENDING) || [];

  return (
    <Layout>
      <Typography variant="h4" gutterBottom>
        Notification Center
      </Typography>

      {pendingNotifications.length > 0 && (
        <Box mb={4}>
          <Typography variant="h6" gutterBottom color="error">
            Pending Notifications ({pendingNotifications.length})
          </Typography>
          <List>
            {pendingNotifications.map((notification) => (
              <Card key={notification.id} sx={{ mb: 2 }}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="start">
                    <Box>
                      <Typography variant="h6">{notification.dustbinLocation}</Typography>
                      <Typography variant="body2" color="textSecondary">
                        Collector: {notification.collectorName}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Level: {notification.level.toFixed(1)}%
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {new Date(notification.createdAt).toLocaleString()}
                      </Typography>
                    </Box>
                    <Box display="flex" flexDirection="column" gap={1}>
                      <Chip
                        label={notification.status}
                        color={getStatusColor(notification.status) as any}
                        size="small"
                      />
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<CheckCircleIcon />}
                        onClick={() => markAsResolvedMutation.mutate(notification.id)}
                      >
                        Resolve
                      </Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </List>
        </Box>
      )}

      {otherNotifications.length > 0 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Other Notifications ({otherNotifications.length})
          </Typography>
          <List>
            {otherNotifications.map((notification) => (
              <Card key={notification.id} sx={{ mb: 2 }}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="start">
                    <Box>
                      <Typography variant="h6">{notification.dustbinLocation}</Typography>
                      <Typography variant="body2" color="textSecondary">
                        Collector: {notification.collectorName}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Level: {notification.level.toFixed(1)}%
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {new Date(notification.createdAt).toLocaleString()}
                      </Typography>
                    </Box>
                    <Chip
                      label={notification.status}
                      color={getStatusColor(notification.status) as any}
                      size="small"
                    />
                  </Box>
                </CardContent>
              </Card>
            ))}
          </List>
        </Box>
      )}

      {notifications?.length === 0 && (
        <Card>
          <CardContent>
            <Box textAlign="center" py={4}>
              <WarningIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="textSecondary">
                No notifications found
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}
    </Layout>
  );
};

export default NotificationCenter;


