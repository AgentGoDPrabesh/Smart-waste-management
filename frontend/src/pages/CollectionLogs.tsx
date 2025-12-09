import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
} from '@mui/material';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { collectionLogApi } from '../services/api';

const CollectionLogs: React.FC = () => {
  const { user } = useAuth();
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const { data: logs, isLoading } = useQuery({
    queryKey: ['collection-logs', user?.userId, startDate, endDate],
    queryFn: () => {
      const start = startDate ? startDate.toISOString() : undefined;
      const end = endDate ? endDate.toISOString() : undefined;
      if (user?.role === 'GARBAGE_COLLECTOR') {
        return collectionLogApi.getAll(user.userId, start, end);
      }
      return collectionLogApi.getAll(undefined, start, end);
    },
  });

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
      <Typography variant="h4" gutterBottom>
        Collection Logs
      </Typography>

      <Box display="flex" gap={2} mb={3} flexWrap="wrap">
        <TextField
          label="Start Date"
          type="date"
          value={startDate ? startDate.toISOString().split('T')[0] : ''}
          onChange={(e) => setStartDate(e.target.value ? new Date(e.target.value) : null)}
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label="End Date"
          type="date"
          value={endDate ? endDate.toISOString().split('T')[0] : ''}
          onChange={(e) => setEndDate(e.target.value ? new Date(e.target.value) : null)}
          InputLabelProps={{ shrink: true }}
        />
        <Button
          variant="outlined"
          onClick={() => {
            setStartDate(null);
            setEndDate(null);
          }}
        >
          Clear Filters
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Dustbin Location</TableCell>
              <TableCell>Collector</TableCell>
              <TableCell>Notes</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {logs?.map((log) => (
              <TableRow key={log.id}>
                <TableCell>{new Date(log.collectedAt).toLocaleString()}</TableCell>
                <TableCell>{log.dustbinLocation}</TableCell>
                <TableCell>{log.collectorName}</TableCell>
                <TableCell>{log.notes || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {logs?.length === 0 && (
        <Card sx={{ mt: 3 }}>
          <CardContent>
            <Box textAlign="center" py={4}>
              <Typography variant="h6" color="textSecondary">
                No collection logs found
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}
    </Layout>
  );
};

export default CollectionLogs;

