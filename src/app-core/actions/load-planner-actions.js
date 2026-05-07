import { LoadPlannerReducerConstants } from '../constants/reducer-contants';

export const setCustomerFilterForLoadPlanner = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerReducerConstants.setCustomerFilter, payload: data });
};

export const setBookedByFilterForLoadPlanner = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerReducerConstants.setBookedByFilter, payload: data });
};

export const setOriginFilterForLoadPlanner = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerReducerConstants.setOriginFilter, payload: data });
};

export const setDestinationFilterForLoadPlanner = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerReducerConstants.setDestinationFilter, payload: data });
};

export const setVehicleSizeFilterForLoadPlanner = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerReducerConstants.setVehicleSizeFilter, payload: data });
};

export const resetAllFilterForLoadPlanner = () => async (dispatch) => {
	dispatch({ type: LoadPlannerReducerConstants.resetAllFilter, payload: null });
};
