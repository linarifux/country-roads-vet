import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { fetchCurrentAdmin } from '../../features/auth/authSlice';

export default function ProtectedRoute({ children }) {
  const dispatch = useDispatch();
  const { admin, checked } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!checked) dispatch(fetchCurrentAdmin());
  }, [checked, dispatch]);

  if (!checked) return <div className="p-10 text-center text-sm text-stone-500">Checking session...</div>;
  return admin ? children : <Navigate to="/admin/login" replace />;
}