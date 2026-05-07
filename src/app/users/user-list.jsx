import { themeQuartz } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { useEffect, useMemo, useState } from 'react';
import { toastError } from '../../app-core/services/toast-service';
import { deleteUser, getUserGridRecord } from '../../app-core/services/user-service';

const UserList = () => {
	const [rowData, setRowData] = useState([]);

	const fetchUsers = async () => {
		try {
			const response = await getUserGridRecord();
			if (response.data) {
				setRowData(response.data);
			}
		} catch (error) {
			const message = error?.response?.data?.message || 'Failed to fetch users';
			toastError(message);
		}
	};

	useEffect(() => {
		fetchUsers();
	}, []);

	const deleteRecord = async (id) => {
		try {
			const response = await deleteUser(id);
			if (response?.data) {
				fetchUsers();
			}
		} catch (error) {
			const message = error?.response?.data?.message || 'Failed to delete user';
			toastError(message);
		}
	};

	const columnDefs = useMemo(
		() => [
			{ headerName: 'ID', field: 'id', flex: 1 },
			{ headerName: 'Name', field: 'name', flex: 1 },
			{ headerName: 'Email', field: 'email', flex: 1 },
			{
				headerName: 'Status',
				field: 'status',
				valueFormatter: (p) => (p.value === 1 ? 'Active' : 'Inactive'),
				flex: 1,
			},
			{
				headerName: 'Created',
				field: 'createdAt',
				valueFormatter: (p) => new Date(p.value).toLocaleDateString(),
				flex: 1,
			},
			{
				headerName: 'Actions',
				cellRenderer: (params) => (
					<button onClick={() => deleteRecord(params.data.id)} className="text-red-500">
						Delete
					</button>
				),
				flex: 1,
			},
		],
		[]
	);

	return (
		<div className="p-6">
			<h1 className="text-xl font-bold mb-4">Users</h1>
			<div className="w-full h-[500px]">
				<AgGridReact
					theme={themeQuartz}
					rowData={rowData}
					columnDefs={columnDefs}
					pagination={true}
					loading={!rowData.length}
					noRowsOverlayComponent={() => <span>No records found</span>}
				/>
			</div>
		</div>
	);
};

export default UserList;
