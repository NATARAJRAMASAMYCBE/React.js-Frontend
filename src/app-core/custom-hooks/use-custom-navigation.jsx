import { useNavigate } from 'react-router-dom';

const useCustomNavigation = () => {
	const navigate = useNavigate();

	const url = (path) => navigate(path, { replace: true });

	return { url };
};

export default useCustomNavigation;
