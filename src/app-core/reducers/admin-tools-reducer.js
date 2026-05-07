import { AdminToolsReducerConstants } from '../constants/reducer-contants';

export const AdminToolsReducer = (state = {}, action) => {
	switch (action.type) {
		case AdminToolsReducerConstants.setVehicleMatchGlobalSettings:
			return {
				...state,
				autoNoConfigRules: {
					...state.autoNoConfigRules,
					vehicleMatchGlobalSettings: action.payload,
				},
			};

		default:
			return state;
	}
};
