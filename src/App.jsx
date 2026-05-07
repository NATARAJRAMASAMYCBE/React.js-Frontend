import { Suspense, lazy } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import ProtectedRoute from './app-core/auth/protected-route';

// Lazy imports
const Login = lazy(() => import('./app/login/login'));
const Register = lazy(() => import('./app/register/register'));
const LayoutWrapper = lazy(() => import('./app/layout-wrapper/layout-wrapper'));
const Dashboard = lazy(() => import('./app/dashboard/dashboard'));
const UserList = lazy(() => import('./app/users/user-list'));

function App() {
	return (
		<Router>
			<Suspense fallback={<div>Loading...</div>}>
				<Routes>
					{/* Public Routes */}
					<Route path="/" element={<Login />} />
					<Route path="/login" element={<Login />} />
					<Route path="/register" element={<Register />} />

					{/* Protected Routes */}
					<Route element={<ProtectedRoute />}>
						<Route element={<LayoutWrapper />}>
							<Route path="/dashboard" element={<Dashboard />} />
							<Route path="/user-list" element={<UserList />} />
						</Route>
					</Route>
				</Routes>
			</Suspense>
		</Router>
	);
}

export default App;
