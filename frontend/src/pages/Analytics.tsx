import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Typography,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import Layout from '../components/Layout';
import { dustbinApi, areaApi, collectionLogApi } from '../services/api';
import { DustbinStatus } from '../types';

const Analytics: React.FC = () => {
  const { data: dustbins, isLoading: dustbinsLoading } = useQuery({
    queryKey: ['dustbins'],
    queryFn: () => dustbinApi.getAll(),
  });

  const { data: areas, isLoading: areasLoading } = useQuery({
    queryKey: ['areas'],
    queryFn: () => areaApi.getAll(),
  });

  const { data: logs, isLoading: logsLoading } = useQuery({
    queryKey: ['collection-logs'],
    queryFn: () => collectionLogApi.getAll(),
  });

  if (dustbinsLoading || areasLoading || logsLoading) {
    return (
      <Layout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  const statusData = [
    { name: 'Active', value: dustbins?.filter((d) => d.status === DustbinStatus.ACTIVE).length || 0 },
    { name: 'Full', value: dustbins?.filter((d) => d.status === DustbinStatus.FULL).length || 0 },
    { name: 'Maintenance', value: dustbins?.filter((d) => d.status === DustbinStatus.MAINTENANCE).length || 0 },
  ];

  const areaData = areas?.map((area) => ({
    name: area.name,
    dustbins: area.dustbinCount || 0,
  })) || [];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <Layout>
      <Typography variant="h4" gutterBottom>
        Analytics Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Dustbin Status Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Dustbins by Area
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={areaData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="dustbins" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Layout>
  );
};

export default Analytics;


