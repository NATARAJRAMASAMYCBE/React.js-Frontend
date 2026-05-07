import { LoadPlannerReducerConstants } from '../constants/reducer-contants';

export const LoadPlannerReducer = (state = {}, action) => {
	switch (action.type) {
		case LoadPlannerReducerConstants.setCustomerFilter: {
			return { ...state, customerFilter: action.payload };
		}
		case LoadPlannerReducerConstants.setBookedByFilter: {
			return { ...state, bookedByFilter: action.payload };
		}
		case LoadPlannerReducerConstants.setOriginFilter: {
			return { ...state, originFilter: action.payload };
		}
		case LoadPlannerReducerConstants.setDestinationFilter: {
			return { ...state, destinationFilter: action.payload };
		}
		case LoadPlannerReducerConstants.setVehicleSizeFilter: {
			return { ...state, vehicleSizeFilter: action.payload };
		}
		case LoadPlannerReducerConstants.resetAllFilter:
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
