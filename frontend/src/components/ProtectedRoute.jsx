import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, roles }) => {
    const { user, token } = useAuth();
    const location = useLocation();

    if (!token) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (roles && !roles.includes(user?.role)) {
        // Redirect to appropriate dashboard based on role
        if (user?.role === 'INSTRUCTOR' || user?.role === 'ADMIN') {
            return <Navigate to="/admin" replace />;
        } else if (user?.role === 'STUDENT') {
            return <Navigate to="/" replace />;
        } else {
            return <Navigate to="/" replace />;
        }
    }

    return children;
};

export default ProtectedRoute;
