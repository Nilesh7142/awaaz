import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Import all screens
import SplashScreen from './screens/SplashScreen/SplashScreen';
import LoginScreen from './screens/LoginScreen/LoginScreen';
import HomeScreen from './screens/HomeScreen/HomeScreen';
import BillDetailsScreen from './screens/BillDetailsScreen/BillDetailsScreen';
import ResultsScreen from './screens/ResultsScreen/ResultsScreen';
import CommentsScreen from './screens/CommentsScreen/CommentsScreen';
import ProfileScreen from './screens/ProfileScreen/ProfileScreen';
import LandingPage from './screens/LandingPage/LandingPage';
import AdminPanel from './screens/AdminPanel/AdminPanel';

// Import ProtectedRoute component
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <div className="app-container">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/landing" element={<LandingPage />} />

        {/* Protected Routes - Require Authentication */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomeScreen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bill/:id"
          element={
            <ProtectedRoute>
              <BillDetailsScreen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/results/:id"
          element={
            <ProtectedRoute>
              <ResultsScreen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/comments/:id"
          element={
            <ProtectedRoute>
              <CommentsScreen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfileScreen />
            </ProtectedRoute>
          }
        />

        {/* Admin Only Route */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminPanel />
            </ProtectedRoute>
          }
        />

        {/* 404 - Redirect to home or login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
