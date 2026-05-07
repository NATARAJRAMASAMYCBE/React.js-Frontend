import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const toastSettings = {
	position: 'bottom-right',
	autoClose: 5000,
	hideProgressBar: false,
	newestOnTop: true,
	closeOnClick: true,
	pauseOnHover: true,
	draggable: false,
	theme: 'dark',
};

export const toastSuccess = (message) => {
	toast.success(message, toastSettings);
};

export const toastError = (message) => {
	toast.error(message, toastSettings);
};

export const toastWarning = (message) => {
	toast.warning(message, toastSettings);
};

export const toastInfo = (message) => {
	toast.info(message, toastSettings);
};
