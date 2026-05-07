import _ from 'lodash';
import { VehicleMatchesReducerConstants } from '../constants/reducer-contants';

export const setOfferForVehicles = (data) => async (dispatch, getState) => {
	const offerData = getState().vehicleMatchesState.offerVehicles;
	let results = [];
	if (offerData && offerData?.length) {
		results = [...offerData, ...data];
	} else {
		results = data;
	}
	const uniqData = _.uniqBy(results, 'vehicleId');
	dispatch({ type: VehicleMatchesReducerConstants.setOfferVehicles, payload: uniqData });
};

export const setUpdateOfferForVehicles = (data) => async (dispatch) => {
	if (data && data?.length) {
		const uniqData = _.uniqBy(data, 'vehicleId');
		dispatch({ type: VehicleMatchesReducerConstants.setOfferVehicles, payload: uniqData });
	} else {
		dispatch({ type: VehicleMatchesReducerConstants.setOfferVehicles, payload: data });
	}
};

export const setRadiusFilterForVehicleMatches = (data) => async (dispatch) => {
	dispatch({ type: VehicleMatchesReducerConstants.setRadiusFilter, payload: data });
};

export const setExcludedFilterForVehicleMatches = (data) => async (dispatch) => {
	dispatch({ type: VehicleMatchesReducerConstants.setExcludedFilter, payload: data });
};

export const setMatchTypeFilterForVehicleMatches = (data) => async (dispatch) => {
	dispatch({ type: VehicleMatchesReducerConstants.setMatchTypeFilter, payload: data });
};

export const setVehicleSizeFilterForVehicleMatches = (data) => async (dispatch) => {
	dispatch({ type: VehicleMatchesReducerConstants.setVehicleSizeFilter, payload: data });
};

export const setTeamFilterForVehicleMatches = (data) => async (dispatch) => {
	dispatch({ type: VehicleMatchesReducerConstants.setTeamFilter, payload: data });
};

export const resetAllFilterForVehicleMatches = () => async (dispatch) => {
	dispatch({ type: VehicleMatchesReducerConstants.resetAllFilter, payload: null });
};
