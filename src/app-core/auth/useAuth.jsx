import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getIsUserLoggedIn, userLogout } from '../services/common-service';

export const useAuth = () => {
	return useQuery({
		queryKey: ['authUser'],
		queryFn: async () => {
			const res = await getIsUserLoggedIn();
			return res?.data; // ensure only user data is returned
		},
		retry: false,
		staleTime: 1000 * 60 * 5, // 5 minutes
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		refetchOnMount: false,
	});
};

export const useLogout = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: userLogout,
		onSuccess: () => {
			queryClient.removeQueries(['authUser']);
		},
	});
};
