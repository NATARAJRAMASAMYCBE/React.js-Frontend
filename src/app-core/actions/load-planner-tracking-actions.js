import { LoadPlannerTrackingReducerConstants } from '../constants/reducer-contants';

export const setCustomerFilterForLoadPlannerTracking = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerTrackingReducerConstants.setCustomerFilter, payload: data });
};

export const setOriginFilterForLoadPlannerTracking = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerTrackingReducerConstants.setOriginFilter, payload: data });
};

export const setDestinationFilterForLoadPlannerTracking = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerTrackingReducerConstants.setDestinationFilter, payload: data });
};

export const setVehicleSizeFilterForLoadPlannerTracking = (data) => async (dispatch) => {
	dispatch({ type: LoadPlannerTrackingReducerConstants.setVehicleSizeFilter, payload: data });
};

export const resetAllFilterForLoadPlannerTracking = () => async (dispatch) => {
	dispatch({ type: LoadPlannerTrackingReducerConstants.resetAllFilter, payload: null });
};
