import { BrokeredShipmentReducerConstants } from '../constants/reducer-contants';

export const BrokeredShipmentReducer = (state = {}, action) => {
	switch (action.type) {
		case BrokeredShipmentReducerConstants.setCustomerFilter: {
			return { ...state, customerFilter: action.payload };
		}
		case BrokeredShipmentReducerConstants.setOriginFilter: {
			return { ...state, originFilter: action.payload };
		}
		case BrokeredShipmentReducerConstants.setDestinationFilter: {
			return { ...state, destinationFilter: action.payload };
		}
		case BrokeredShipmentReducerConstants.setVehicleSizeFilter: {
			return { ...state, vehicleSizeFilter: action.payload };
		}
		case BrokeredShipmentReducerConstants.resetAllFilter:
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
