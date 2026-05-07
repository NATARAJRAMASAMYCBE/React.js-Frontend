import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../app-core/auth/useAuth';
import { SidebarMenuModel } from '../../app-core/data-model/common-data-model';

export default function Sidebar() {
	const { data: user } = useAuth();
	const [openMenus, setOpenMenus] = useState({});
	const navigate = useNavigate(); // 👈 added

	const toggleMenu = (label) => {
		setOpenMenus((prev) => ({
			...prev,
			[label]: !prev[label],
		}));
	};

	const hasAccess = (item) => {
		return true;
	};

	return (
		<div className="w-64 h-screen bg-gray-900 text-white p-4">
			<h2 className="text-xl font-bold mb-6">My App</h2>

			{SidebarMenuModel.map((item) => {
				if (!hasAccess(item)) return null;

				if (item.children) {
					return (
						<div key={item.label}>
							<button
								onClick={() => toggleMenu(item.label)}
								className="w-full text-left p-2 hover:bg-gray-700 rounded flex justify-between"
							>
								<span>
									{item.icon} {item.label}
								</span>
								<span>{openMenus[item.label] ? '−' : '+'}</span>
							</button>

							{openMenus[item.label] && (
								<div className="ml-4 mt-2 space-y-1">
									{item.children.map((sub) =>
										hasAccess(sub) ? (
											<div
												key={sub.label}
												onClick={() => navigate(sub.path)} // 👈 navigation here
												className="p-2 hover:bg-gray-700 rounded cursor-pointer"
											>
												{sub.label}
											</div>
										) : null
									)}
								</div>
							)}
						</div>
					);
				}

				return (
					<div
						key={item.label}
						onClick={() => navigate(item.path)} // 👈 navigation here
						className="p-2 hover:bg-gray-700 rounded cursor-pointer"
					>
						{item.icon} {item.label}
					</div>
				);
			})}
		</div>
	);
}
