import { deleteRecord, getRecord, patchRecord, postRecord } from './http-common-service';

export const getUserGridRecord = () => {
	return getRecord(`user`);
};

export const getUserById = (userId) => {
	return getRecord(`user/${userId}`);
};

export const createUser = (userData) => {
	return postRecord(`user`, userData);
};

export const updateUser = (userId, userData) => {
	return patchRecord(`user/${userId}`, userData);
};

export const deleteUser = (userId) => {
	return deleteRecord(`user/${userId}`, {});
};

export const bulkDeleteUsers = (userIds) => {
	return deleteRecord(`user`, { userIds });
};

export const toggleUserStatus = (userId, status) => {
	return postRecord(`user/${userId}/toggle-status`, { status });
};

export const resetUserPassword = (userId) => {
	return postRecord(`user/${userId}/reset-password`, {});
};

export const getUserRoles = () => {
	return getRecord(`roles`);
};

export const assignUserRole = (userId, roleId) => {
	return postRecord(`user/${userId}/assign-role`, { roleId });
};

export const removeUserRole = (userId, roleId) => {
	return postRecord(`user/${userId}/remove-role`, { roleId });
};

export const getUserPermissions = (userId) => {
	return getRecord(`user/${userId}/permissions`);
};

export const updateUserPermissions = (userId, permissions) => {
	return postRecord(`user/${userId}/update-permissions`, { permissions });
};

export const getUserActivityLogs = (userId) => {
	return getRecord(`user/${userId}/activity-logs`);
};

export const exportUsers = () => {
	return getRecord(`user/export`);
};

export const importUsers = (file) => {
	const formData = new FormData();
	formData.append('file', file);
	return postRecord(`user/import`, formData);
};
