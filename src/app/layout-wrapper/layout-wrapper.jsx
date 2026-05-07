// import { useState } from 'react';
// import { Outlet } from 'react-router-dom';

import { Outlet } from 'react-router-dom';
import Header from './header';
import Sidebar from './side-bar';

// export default function LayoutWrapper() {
// 	const [sidebarOpen, setSidebarOpen] = useState(true);
// 	const [menuOpen, setMenuOpen] = useState(false);

// 	return (
// 		<div className="flex h-screen bg-gray-100">
// 			{/* Sidebar */}
// 			<div className={`bg-gray-900 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
// 				<div className="p-4 flex justify-between items-center">
// 					{sidebarOpen && <h1 className="text-lg font-bold">MyApp</h1>}
// 					<button onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
// 				</div>

// 				<nav className="mt-4">
// 					<ul>
// 						<li className="p-3 hover:bg-gray-700 cursor-pointer">{sidebarOpen ? 'Dashboard' : '🏠'}</li>
// 						<li className="p-3 hover:bg-gray-700 cursor-pointer">{sidebarOpen ? 'Users' : '👤'}</li>
// 						<li className="p-3 hover:bg-gray-700 cursor-pointer">{sidebarOpen ? 'Settings' : '⚙️'}</li>
// 					</ul>
// 				</nav>
// 			</div>

// 			{/* Main Section */}
// 			<div className="flex-1 flex flex-col">
// 				{/* Header */}
// 				<header className="bg-white shadow p-4 flex justify-between items-center">
// 					<h2 className="text-xl font-semibold">Dashboard</h2>

// 					{/* Profile Menu */}
// 					<div className="relative">
// 						<button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center space-x-2">
// 							<img src="https://i.pravatar.cc/40" alt="profile" className="w-8 h-8 rounded-full" />
// 							<span>John</span>
// 						</button>

// 						{menuOpen && (
// 							<div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg">
// 								<ul className="text-gray-700">
// 									<li className="p-2 hover:bg-gray-100 cursor-pointer">Profile</li>
// 									<li className="p-2 hover:bg-gray-100 cursor-pointer">Account Settings</li>
// 									<li className="p-2 hover:bg-gray-100 cursor-pointer text-red-500">Logout</li>
// 								</ul>
// 							</div>
// 						)}
// 					</div>
// 				</header>

// 				{/* Content */}
// 				<main className="p-6 flex-1 overflow-auto">
// 					<div className="bg-white p-6 rounded-lg shadow">
// 						<Outlet />
// 					</div>
// 				</main>
// 			</div>
// 		</div>
// 	);
// }

// import { useState } from 'react';
// import { Outlet } from 'react-router-dom';
// import SideNavbar from './side-bar';

// export default function LayoutWrapper() {
// 	const [sidebarOpen, setSidebarOpen] = useState(true);

// 	// 🔥 Example: get from auth context / JWT
// 	const userRole = 'admin'; // "user" | "manager"

// 	return (
// 		<div className="flex h-screen">
// 			<SideNavbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} userRole={userRole} />

// 			<div className="flex-1 flex flex-col">
// 				<Header />

// 				<main className="p-6 flex-1">
// 					<Outlet />
// 				</main>
// 			</div>
// 		</div>
// 	);
// }

export default function Layout() {
	return (
		<div className="flex">
			<Sidebar />

			<div className="flex-1 flex flex-col">
				<Header />

				<main className="p-6 bg-gray-100 min-h-screen">
					<Outlet />
				</main>
			</div>
		</div>
	);
}
