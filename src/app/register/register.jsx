import { useState } from 'react';
import { Link } from 'react-router-dom';
import { postRegister } from '../../app-core/services/common-service';
import { toastError, toastSuccess } from '../../app-core/services/toast-service';

export default function Register() {
	const [form, setForm] = useState({
		name: '',
		email: '',
		password: '',
		confirmPassword: '',
	});

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		if (form.password !== form.confirmPassword) {
			toastError('Passwords do not match');
			return;
		}

		console.log(form);

		postRegister(form).then((response) => {
			try {
				if (response.isSuccess) {
					toastSuccess(response.data.message);
					// navigate(LoadPlannerNavigationList[0].path, { replace: true });
				} else {
					toastError(response.data.message);
					// setLoginResult(CommonConstants.loginErrorMessage);
				}
			} catch (error) {
				toastError(error.message);
			}
		});
	};

	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-100">
			<form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md w-96">
				<h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

				<input type="text" name="name" placeholder="Username" className="w-full mb-4 p-2 border rounded" onChange={handleChange} />

				<input type="email" name="email" placeholder="Email" className="w-full mb-4 p-2 border rounded" onChange={handleChange} />

				<input
					type="password"
					name="password"
					placeholder="Password"
					className="w-full mb-4 p-2 border rounded"
					onChange={handleChange}
				/>

				<input
					type="password"
					name="confirmPassword"
					placeholder="Confirm Password"
					className="w-full mb-4 p-2 border rounded"
					onChange={handleChange}
				/>

				<button className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600">Register</button>

				<p className="text-sm mt-4 text-center">
					Already have an account?{' '}
					<Link to="/" className="text-blue-500">
						Login
					</Link>
				</p>
			</form>
		</div>
	);
}
