import { BrokeredShipmentReducerConstants } from '../constants/reducer-contants';

export const setCustomerFilterForBrokeredShipments = (data) => async (dispatch) => {
	dispatch({ type: BrokeredShipmentReducerConstants.setCustomerFilter, payload: data });
};

export const setOriginFilterForBrokeredShipments = (data) => async (dispatch) => {
	dispatch({ type: BrokeredShipmentReducerConstants.setOriginFilter, payload: data });
};

export const setDestinationFilterForBrokeredShipments = (data) => async (dispatch) => {
	dispatch({ type: BrokeredShipmentReducerConstants.setDestinationFilter, payload: data });
};

export const setVehicleSizeFilterForBrokeredShipments = (data) => async (dispatch) => {
	dispatch({ type: BrokeredShipmentReducerConstants.setVehicleSizeFilter, payload: data });
};

export const resetAllFilterForBrokeredShipments = () => async (dispatch) => {
	dispatch({ type: BrokeredShipmentReducerConstants.resetAllFilter, payload: null });
};
