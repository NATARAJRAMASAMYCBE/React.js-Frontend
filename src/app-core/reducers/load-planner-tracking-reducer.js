import { LoadPlannerTrackingReducerConstants } from '../constants/reducer-contants';

export const LoadPlannerTrackingReducer = (state = {}, action) => {
	switch (action.type) {
		case LoadPlannerTrackingReducerConstants.setCustomerFilter: {
			return { ...state, customerFilter: action.payload };
		}
		case LoadPlannerTrackingReducerConstants.setOriginFilter: {
			return { ...state, originFilter: action.payload };
		}
		case LoadPlannerTrackingReducerConstants.setDestinationFilter: {
			return { ...state, destinationFilter: action.payload };
		}
		case LoadPlannerTrackingReducerConstants.setVehicleSizeFilter: {
			return { ...state, vehicleSizeFilter: action.payload };
		}
		case LoadPlannerTrackingReducerConstants.resetAllFilter:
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
