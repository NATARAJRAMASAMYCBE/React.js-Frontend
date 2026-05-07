import { CommonConstants } from '../constants/common-constants';
import { queryClient } from '../services/query-client';
import { toastError } from '../services/toast-service';

export const redirectToLogin = () => {
	sessionStorage.clear();
	location.href = '/login';
};

export const handleApiError = (error) => {
	const status = error?.response?.status;

	if (!status) return;

	switch (status) {
		case 400:
			toastError(JSON.stringify(error?.response?.data?.errors));
			break;

		case 401:
			if (window.location.pathname !== '/login') {
				toastError(error?.response?.data?.message || CommonConstants.sessionErrorMessage);
				forceLogout();
			}
			break;

		case 403:
			toastError(error?.response?.data?.message || CommonConstants.permissionErrorMessage);
			forceLogout();
			break;

		case 404:
			toastError(error?.response?.data?.message || CommonConstants.serverErrorMessage);
			break;

		default:
			toastError(error?.response?.data?.message || 'Something went wrong');
	}
};

const forceLogout = () => {
	queryClient.clear();

	if (window.location.pathname !== '/login') {
		redirectToLogin();
	}

	// if (window.location.pathname !== '/') {
	// 	redirectToLogin();
	// }
};

export const filterMenuByRole = (menu, role) => {
	return menu
		.filter((item) => item.roles?.includes(role))
		.map((item) => {
			if (item.children) {
				const filteredChildren = filterMenuByRole(item.children, role);
				return { ...item, children: filteredChildren };
			}
			return item;
		})
		.filter((item) => !item.children || item.children.length > 0);
};
