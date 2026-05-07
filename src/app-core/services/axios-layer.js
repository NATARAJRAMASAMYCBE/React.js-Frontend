import axios from 'axios';
import { handleApiError } from '../helpers/utils';

const { VITE_API_GATEWAY } = import.meta.env;

console.log('Environment from axiosbase: ' + import.meta.env.VITE_API_GATEWAY);

const axiosClient = axios.create({
	baseURL: VITE_API_GATEWAY,
	withCredentials: true, // ✅ always enabled
	headers: {
		'Content-Type': 'application/json',
	},
});

axiosClient.interceptors.response.use(
	(response) => response,
	(error) => {
		handleApiError(error);
		return Promise.reject(error); // IMPORTANT for TanStack Query
	}
);

export default axiosClient;
