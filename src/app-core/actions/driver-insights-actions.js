import { DriverInSightsReducerConstants } from '../constants/reducer-contants';
import { ShipmentDropDownSource } from '../settings/drop-down-source';


export const setStatusFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().driverInsightState.driverInsightFilterSource?.statusSource;
	if (!stateData) {
		dispatch({
			type: DriverInSightsReducerConstants.setDriverInsightFilterSource,
			payload: { filterData: ShipmentDropDownSource, filterName: 'statusSource' },
		});
	}
};

export const setStatusFilterForDriverInsights = (data) => async (dispatch) => {
	dispatch({ type: DriverInSightsReducerConstants.setStatusFilter, payload: data });
};

export const setDateRangeFilterForDriverInsights = (data) => async (dispatch) => {
	dispatch({ type: DriverInSightsReducerConstants.setDateRangeFilter, payload: data });
};

export const resetAllFilterForDriverInsights = () => async (dispatch) => {
	dispatch({ type: DriverInSightsReducerConstants.resetAllFilter, payload: null });
};
