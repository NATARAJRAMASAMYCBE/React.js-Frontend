import { QuoteReducerConstants } from '../constants/reducer-contants';

export const setCustomerFilterForQuote = (data) => async (dispatch) => {
	dispatch({ type: QuoteReducerConstants.setCustomerFilter, payload: data });
};

export const setOriginFilterForQuote = (data) => async (dispatch) => {
	dispatch({ type: QuoteReducerConstants.setOriginFilter, payload: data });
};

export const setDestinationFilterForQuote = (data) => async (dispatch) => {
	dispatch({ type: QuoteReducerConstants.setDestinationFilter, payload: data });
};

export const setVehicleSizeFilterForQuote = (data) => async (dispatch) => {
	dispatch({ type: QuoteReducerConstants.setVehicleSizeFilter, payload: data });
};

export const resetAllFilterForQuote = () => async (dispatch) => {
	dispatch({ type: QuoteReducerConstants.resetAllFilter, payload: null });
};
