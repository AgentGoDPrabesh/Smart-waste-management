import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import DustbinManagement from './pages/DustbinManagement';
import NotificationCenter from './pages/NotificationCenter';
import AreaManagement from './pages/AreaManagement';
import CollectionLogs from './pages/CollectionLogs';
import Analytics from './pages/Analytics';
import IotDeviceManagement from './pages/IotDeviceManagement';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dustbins"
        element={
          <ProtectedRoute>
            <DustbinManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <NotificationCenter />
          </ProtectedRoute>
        }
      />
      <Route
        path="/areas"
        element={
          <ProtectedRoute>
            <AreaManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/collection-logs"
        element={
          <ProtectedRoute>
            <CollectionLogs />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />
      <Route
        path="/iot-devices"
        element={
          <ProtectedRoute requiredRole="ADMIN">
            <IotDeviceManagement />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;


