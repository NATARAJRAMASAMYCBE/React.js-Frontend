import { LoginHistoryReducerConstants } from '../constants/reducer-contants';

export const LoginHistoryReducer = (state = {}, action) => {
	switch (action.type) {
		case LoginHistoryReducerConstants.setCustomerNameFilter: {
			return { ...state, customerName: action.payload };
		}
		case LoginHistoryReducerConstants.setCompanyNameFilter: {
			return { ...state, companyName: action.payload };
		}
		case LoginHistoryReducerConstants.resetAllFilter:
			return {
				...state,
				customerName: [],
				companyName: [],
			};
		default:
			return state;
	}
};
