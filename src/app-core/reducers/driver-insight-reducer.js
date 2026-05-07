import { DriverInSightsReducerConstants } from '../constants/reducer-contants';
import { ShipmentDropDownSource } from '../settings/drop-down-source';


export const DriverInsightReducer = (state = {}, action) => {
	switch (action.type) {
		case DriverInSightsReducerConstants.setDriverInsightFilterSource: {
			return {
				...state,
				driverInsightFilterSource: { statusSource: action.payload.filterData }
			};
		}

		case DriverInSightsReducerConstants.setStatusFilter: {
			return { ...state, status: action.payload };
		}

		case DriverInSightsReducerConstants.setDateRangeFilter: {
			return { ...state, fromDate: action.payload.fromDate, toDate: action.payload.toDate };
		}

		case DriverInSightsReducerConstants.resetAllFilter:
			return {
				...state,
				status: ShipmentDropDownSource[0].value,
				fromDate: null,
				toDate: null,
			};
		default:
			return state;
	}
};
