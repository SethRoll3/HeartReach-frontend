import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { getToken } from '../utils/auth.js';

// Protege rutas: exige sesión válida y, opcionalmente, un rol permitido.
// Uso: <ProtectedRoute roles={['ADMIN']}><AdminPanel/></ProtectedRoute>
export const ProtectedRoute = ({ children, roles }) => {
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  let payload;
  try {
    payload = jwtDecode(token);
  } catch {
    localStorage.removeItem('authToken');
    return <Navigate to="/login" replace />;
  }

  // Token expirado
  if (payload.exp && payload.exp * 1000 < Date.now()) {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userLogued');
    return <Navigate to="/login" replace />;
  }

  // Restricción por rol
  if (roles && roles.length > 0 && !roles.includes(payload.role)) {
    return <Navigate to="/home" replace />;
  }

  return children;
};
