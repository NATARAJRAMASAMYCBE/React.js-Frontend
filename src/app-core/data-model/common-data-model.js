export const SidebarMenuModel = [
	{
		label: 'Dashboard',
		icon: '🏠',
		path: '/dashboard',
		roles: ['admin', 'user'],
	},
	{
		label: 'Users',
		icon: '👤',
		roles: ['admin'],
		children: [
			{
				label: 'All Users',
				path: '/user-list',
				roles: ['admin'],
			},
			{
				label: 'Roles',
				roles: ['admin'],
				children: [
					{ label: 'Admin', path: '/users/admin', roles: ['admin'] },
					{ label: 'Editor', path: '/users/editor', roles: ['admin'] },
				],
			},
		],
	},
	{
		label: 'Reports',
		icon: '📊',
		roles: ['admin', 'manager'],
		children: [
			{ label: 'Sales', path: '/reports/sales', roles: ['admin', 'manager'] },
			{ label: 'Revenue', path: '/reports/revenue', roles: ['admin'] },
		],
	},
	{
		label: 'Settings',
		icon: '⚙️',
		roles: ['admin', 'user'],
	},
];

// export const menuConfig = [
//   {
//     label: "Dashboard",
//     icon: "🏠",
//     path: "/",
//     roles: ["admin", "user"]
//   },
//   {
//     label: "Admin",
//     icon: "⚙️",
//     roles: ["admin"],
//     children: [
//       {
//         label: "Users",
//         path: "/users",
//         roles: ["admin"]
//       },
//       {
//         label: "Settings",
//         path: "/settings",
//         roles: ["admin"]
//       }
//     ]
//   },
//   {
//     label: "Profile",
//     icon: "👤",
//     path: "/profile",
//     roles: ["admin", "user"]
//   }
// ];
