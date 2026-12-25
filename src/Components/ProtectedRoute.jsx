import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from './../hooks/useAuth';


export default function ProtectedRoute() {

  const { loggedUser } = useAuth();
  const location = useLocation();
  
  if (!loggedUser) {
    return <Navigate to='/login' state={{from: location.pathname}} replace />
  }

  return <Outlet /> ;
}
