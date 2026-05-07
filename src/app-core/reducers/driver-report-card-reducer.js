import { DriverReportCardReducerConstants } from '../constants/reducer-contants';
import { DateRangeDropDownSource } from '../settings/drop-down-source';

export const DriverReportCardReducer = (state = {}, action) => {
	switch (action.type) {
		case DriverReportCardReducerConstants.setDriverReportCardFilterSource: {
			return {
				...state,
				driverReportCardFilterSource: { dateRangeSource: action.payload.filterData },
			};
		}

		case DriverReportCardReducerConstants.setDateRangeFilter: {
			return { ...state, dateRange: action.payload };
		}

		case DriverReportCardReducerConstants.resetAllFilter:
			return {
				...state,
				dateRange: Number(DateRangeDropDownSource[0].value),
			};
		default:
			return state;
	}
};
