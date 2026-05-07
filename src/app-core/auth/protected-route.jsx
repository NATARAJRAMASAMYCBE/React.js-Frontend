import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './useAuth';

export default function ProtectedRoute() {
	const { data: user, isLoading, isError } = useAuth();

	if (isLoading) return <div>Loading...</div>;

	if (isError) return <Navigate to="/login" />;

	return <Outlet />;
}
