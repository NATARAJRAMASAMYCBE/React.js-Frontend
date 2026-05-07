import { QuoteReducerConstants } from '../constants/reducer-contants';

export const QuoteListReducer = (state = {}, action) => {
	switch (action.type) {
		case QuoteReducerConstants.setCustomerFilter: {
			return { ...state, customerFilter: action.payload };
		}
		case QuoteReducerConstants.setOriginFilter: {
			return { ...state, originFilter: action.payload };
		}
		case QuoteReducerConstants.setDestinationFilter: {
			return { ...state, destinationFilter: action.payload };
		}
		case QuoteReducerConstants.setVehicleSizeFilter: {
			return { ...state, vehicleSizeFilter: action.payload };
		}
		case QuoteReducerConstants.resetAllFilter:
			return {
				...state,
				customerFilter: [],
				originFilter: [],
				destinationFilter: [],
				vehicleSizeFilter: [],
			};
		default:
			return state;
	}
};
