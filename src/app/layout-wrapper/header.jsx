import { useState } from 'react';
import { useAuth, useLogout } from '../../app-core/auth/useAuth';

export default function Header() {
	const { data: user } = useAuth();
	const { mutate: logout } = useLogout();
	const [open, setOpen] = useState(false);

	return (
		<>
			<div className="h-16 bg-white shadow flex justify-between items-center px-6">
				<h1 className="text-lg font-semibold">Dashboard</h1>

				<div className="relative">
					<button onClick={() => setOpen(!open)} className="flex items-center space-x-2">
						<img src="https://i.pravatar.cc/40" alt="profile" className="w-8 h-8 rounded-full" />
						<span>{user?.name}</span>
					</button>
					{/* <button onClick={() => setOpen(!open)} className="bg-gray-200 px-4 py-2 rounded">
						{user?.name}
					</button> */}

					{open && (
						<div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg">
							<ul className="text-gray-700">
								<li className="p-2 hover:bg-gray-100 cursor-pointer">Profile</li>
								<li className="p-2 hover:bg-gray-100 cursor-pointer">Account Settings</li>
								<li className="p-2 hover:bg-gray-100 cursor-pointer text-red-500" onClick={() => logout()}>
									Logout
								</li>
							</ul>
						</div>
						// <div className="absolute right-0 mt-2 w-48 bg-white shadow rounded">
						// 	<div className="p-2 hover:bg-gray-100 cursor-pointer">Account Settings</div>

						// 	<div onClick={() => logout()} className="p-2 hover:bg-gray-100 cursor-pointer text-red-500">
						// 		Logout
						// 	</div>
						// </div>
					)}
				</div>
			</div>
		</>

		// 	<div className="flex-1 flex flex-col">
		// {/* Header */}
		// <header className="bg-white shadow p-4 flex justify-between items-center">
		// 	<h2 className="text-xl font-semibold">Dashboard</h2>

		// 	{/* Profile Menu */}
		// 	<div className="relative">
		// 		<button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center space-x-2">
		// 			<img src="https://i.pravatar.cc/40" alt="profile" className="w-8 h-8 rounded-full" />
		// 			<span>John</span>
		// 		</button>

		// 		{menuOpen && (
		// 			<div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg">
		// 				<ul className="text-gray-700">
		// 					<li className="p-2 hover:bg-gray-100 cursor-pointer">Profile</li>
		// 					<li className="p-2 hover:bg-gray-100 cursor-pointer">Account Settings</li>
		// 					<li className="p-2 hover:bg-gray-100 cursor-pointer text-red-500">Logout</li>
		// 				</ul>
		// 			</div>
		// 		)}
		// 	</div>
		// </header>
	);
}
