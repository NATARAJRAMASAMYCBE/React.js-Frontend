import { DispatchedShipmentReducerConstants } from '../constants/reducer-contants';

export const setCustomerFilterForDispatchShipments = (data) => async (dispatch) => {
	dispatch({ type: DispatchedShipmentReducerConstants.setCustomerFilter, payload: data });
};

export const setBookedByFilterForDispatchShipments = (data) => async (dispatch) => {
	dispatch({ type: DispatchedShipmentReducerConstants.setBookedByFilter, payload: data });
};

export const setOriginFilterForDispatchShipments = (data) => async (dispatch) => {
	dispatch({ type: DispatchedShipmentReducerConstants.setOriginFilter, payload: data });
};

export const setDestinationFilterForDispatchShipments = (data) => async (dispatch) => {
	dispatch({ type: DispatchedShipmentReducerConstants.setDestinationFilter, payload: data });
};

export const setVehicleSizeFilterForDispatchShipments = (data) => async (dispatch) => {
	dispatch({ type: DispatchedShipmentReducerConstants.setVehicleSizeFilter, payload: data });
};

export const resetAllFilterForDispatchShipments = () => async (dispatch) => {
	dispatch({ type: DispatchedShipmentReducerConstants.resetAllFilter, payload: null });
};
