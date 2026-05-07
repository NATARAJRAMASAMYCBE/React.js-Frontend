import { DispatchedShipmentReducerConstants } from '../constants/reducer-contants';

export const DispatchedShipmentReducer = (state = {}, action) => {
	switch (action.type) {
		case DispatchedShipmentReducerConstants.setCustomerFilter: {
			return { ...state, customerFilter: action.payload };
		}
		case DispatchedShipmentReducerConstants.setBookedByFilter: {
			return { ...state, bookedByFilter: action.payload };
		}
		case DispatchedShipmentReducerConstants.setOriginFilter: {
			return { ...state, originFilter: action.payload };
		}
		case DispatchedShipmentReducerConstants.setDestinationFilter: {
			return { ...state, destinationFilter: action.payload };
		}
		case DispatchedShipmentReducerConstants.setVehicleSizeFilter: {
			return { ...state, vehicleSizeFilter: action.payload };
		}
		case DispatchedShipmentReducerConstants.resetAllFilter:
			return {
				...state,
				customerFilter: [],
				bookedByFilter: [],
				originFilter: [],
				destinationFilter: [],
				vehicleSizeFilter: [],
			};
		default:
			return state;
	}
};
