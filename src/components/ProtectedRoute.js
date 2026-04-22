import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute Component
 * Wraps routes that require authentication
 * Redirects to login if user is not authenticated
 * Redirects to home if user doesn't have required role
 */
const ProtectedRoute = ({ children, adminOnly = false }) => {
    const token = localStorage.getItem('awaaz_token');
    const userStr = localStorage.getItem('awaaz_user');

    // Check if user is logged in
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Parse user data
    let user = null;
    try {
        user = JSON.parse(userStr || '{}');
    } catch (error) {
        console.error('Failed to parse user data:', error);
        localStorage.removeItem('awaaz_token');
        localStorage.removeItem('awaaz_user');
        return <Navigate to="/login" replace />;
    }

    // Check if admin access is required
    if (adminOnly && user.role !== 'admin') {
        return <Navigate to="/home" replace />;
    }

    // Check if user is suspended
    if (user.isSuspended) {
        localStorage.removeItem('awaaz_token');
        localStorage.removeItem('awaaz_user');
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
