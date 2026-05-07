import { QueryClient } from '@tanstack/react-query';
import { handleApiError } from '../helpers/utils';

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: false,

			onError: (error) => {
				handleApiError(error);
			},
		},

		mutations: {
			onError: (error) => {
				handleApiError(error);
			},
		},
	},
});
