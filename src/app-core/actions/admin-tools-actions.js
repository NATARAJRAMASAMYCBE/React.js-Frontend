import { AdminToolsReducerConstants } from '../constants/reducer-contants';
import { getVehicleMatchGlobalSettings } from '../services/admin-tools-services';

export const setVehicleMatchGlobalSettingsRedux = () => async (dispatch, getState) => {
	let stateData = getState().adminTools?.vehicleMatchGlobalSettings;

	if (!stateData) {
		const responseData = await getVehicleMatchGlobalSettings();
		if (responseData && responseData.data) {
			stateData = responseData.data;
		}
	}
	dispatch({
		type: AdminToolsReducerConstants.setVehicleMatchGlobalSettings,
		payload: { ...stateData },
	});
};
