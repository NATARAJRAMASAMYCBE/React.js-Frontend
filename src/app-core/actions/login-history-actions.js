import { LoginHistoryReducerConstants } from '../constants/reducer-contants';

export const setCustomerNameFilterForLoginHistory = (data) => async (dispatch) => {
	dispatch({ type: LoginHistoryReducerConstants.setCustomerNameFilter, payload: data });
};

export const setCompanyNameFilterForLoginHistory = (data) => async (dispatch) => {
	dispatch({ type: LoginHistoryReducerConstants.setCompanyNameFilter, payload: data });
};

export const resetAllFilterForLoginHistory = () => async (dispatch) => {
	dispatch({ type: LoginHistoryReducerConstants.resetAllFilter, payload: null });
};
