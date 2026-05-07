import { DriverReportCardReducerConstants } from '../constants/reducer-contants';
import { DateRangeDropDownSource } from '../settings/drop-down-source';

export const setDateRangeFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().driverReportCardState.driverReportCardFilterSource?.dateRangeSource;
	if (!stateData) {
		dispatch({
			type: DriverReportCardReducerConstants.setDriverReportCardFilterSource,
			payload: { filterData: DateRangeDropDownSource, filterName: 'dateRangeSource' },
		});
	}
};

export const setDateRangeFilterForDriverReportCard = (data) => async (dispatch) => {
	dispatch({ type: DriverReportCardReducerConstants.setDateRangeFilter, payload: data });
};

export const resetAllFilterForDriverReportCard = () => async (dispatch) => {
	dispatch({ type: DriverReportCardReducerConstants.resetAllFilter, payload: null });
};
