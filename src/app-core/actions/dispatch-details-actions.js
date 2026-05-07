import { DispatchDetailsReducerConstants } from '../constants/reducer-contants';

export const setShipmentDetailsData = (data) => async (dispatch) => {
	dispatch({ type: DispatchDetailsReducerConstants.setShipmentDetails, payload: data });
};

export const setOfferedRateData = (data) => async (dispatch) => {
	dispatch({ type: DispatchDetailsReducerConstants.setOfferedRate, payload: data });
};
