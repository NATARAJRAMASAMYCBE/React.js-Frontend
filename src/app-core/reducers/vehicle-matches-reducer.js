import { VehicleMatchesReducerConstants } from '../constants/reducer-contants';
import { RadiusDropDownSource } from '../settings/drop-down-source';

export const VehicleMatchesReducer = (state = {}, action) => {
	switch (action.type) {
		case VehicleMatchesReducerConstants.setOfferVehicles: {
			return { ...state, offerVehicles: action.payload };
		}
		case VehicleMatchesReducerConstants.setRadiusFilter: {
			return { ...state, radius: action.payload };
		}
		case VehicleMatchesReducerConstants.setExcludedFilter: {
			return { ...state, isExcluded: action.payload };
		}
		case VehicleMatchesReducerConstants.setMatchTypeFilter: {
			return { ...state, matchType: action.payload };
		}
		case VehicleMatchesReducerConstants.setVehicleSizeFilter: {
			return { ...state, vehicleSize: action.payload };
		}
		case VehicleMatchesReducerConstants.setTeamFilter: {
			return { ...state, teamSize: action.payload };
		}
		case VehicleMatchesReducerConstants.resetAllFilter:
			return {
				...state,
				radius: Number(RadiusDropDownSource[5].value),
				isExcluded: false,
				matchType: [],
				vehicleSize: [],
				teamSize: [],
			};
		default:
			return state;
	}
};
