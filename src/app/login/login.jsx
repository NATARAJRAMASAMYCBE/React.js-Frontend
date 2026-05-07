import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { postLogin } from '../../app-core/services/common-service';
import { toastError, toastSuccess } from '../../app-core/services/toast-service';

export default function Login() {
	const navigate = useNavigate();

	const [form, setForm] = useState({ email: '', password: '' });

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const res = await postLogin(form);
			if (res.data) {
				toastSuccess(res.data.message || 'Login successful');
				navigate(`/dashboard`, { replace: true });
			}
		} catch (error) {
			const message = error?.response?.data?.message || 'Login failed';
			toastError(message);
			throw error;
		}
	};

	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-100">
			<form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md w-96">
				<h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

				<input type="email" name="email" placeholder="Email" className="w-full mb-4 p-2 border rounded" onChange={handleChange} />

				<input
					type="password"
					name="password"
					placeholder="Password"
					className="w-full mb-4 p-2 border rounded"
					onChange={handleChange}
				/>

				<button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Login</button>

				<p className="text-sm mt-4 text-center">
					Don't have an account?{' '}
					<Link to="/register" className="text-blue-500">
						Register
					</Link>
				</p>
			</form>
		</div>
	);
}
