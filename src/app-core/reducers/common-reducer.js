import { CommonReducerConstants } from '../constants/reducer-contants';

export const CommonReducer = (state = {}, action) => {
	switch (action.type) {
		case CommonReducerConstants.setLoggedUserData:
			return { ...state, loggedUserData: action.payload };
		case CommonReducerConstants.setCreateOrder:
			return { ...state, isCreateOrder: action.payload };
		case CommonReducerConstants.setSideNavBarList:
			return { ...state, sideNavBarData: action.payload };
		case CommonReducerConstants.setCountryList:
			return { ...state, countryList: action.payload };
		case CommonReducerConstants.setLoadTypeList:
			return { ...state, loadTypeSource: action.payload };
		case CommonReducerConstants.setPostToMyAllianceList:
			return { ...state, postToMyAllianceSource: action.payload };
		case CommonReducerConstants.setCreateOrderVehicleList:
			return { ...state, createOrderVehicleListSource: action.payload };
		case CommonReducerConstants.setCreateOrderVehicleModeSource:
			return { ...state, createOrderVehicleModeSource: action.payload };
		case CommonReducerConstants.setAllAccessoryDropdownSource:
			return { ...state, allAccessoryDropdownSource: action.payload };
		case CommonReducerConstants.setAccessorialTotal:
			return { ...state, accessorialTotal: action.payload };
		case CommonReducerConstants.setAppTheme:
			return { ...state, appTheme: action.payload };
		case CommonReducerConstants.setUserPreference:
			return { ...state, userPreference: action.payload };
		case CommonReducerConstants.setUserPreferenceSourceList:
			return { ...state, userPreferenceSourceList: action.payload };
		case CommonReducerConstants.setSelectedUserPreference:
			return { ...state, selectedUserPreference: action.payload };
		case CommonReducerConstants.setAllGridSettings:
			if (action.payload.fieldName) {
				return {
					...state,
					allGridSettings: {
						...state.allGridSettings,
						[action.payload.gridName]: {
							...state.allGridSettings[action.payload.gridName],
							[action.payload.fieldName]: action.payload.data,
						},
					},
				};
			} else {
				return { ...state, allGridSettings: action.payload };
			}
		case CommonReducerConstants.setCommonGridFilter:
			if (action.payload.filterName) {
				return {
					...state,
					commonGridFilter: {
						...state.commonGridFilter,
						[action.payload.filterName]: action.payload.filterData,
					},
				};
			} else {
				return { ...state, commonGridFilter: action.payload.filterData };
			}
		case CommonReducerConstants.setCommonFilterSource:
			if (action.payload.filterName) {
				return {
					...state,
					commonFilterSource: {
						...state.commonFilterSource,
						[action.payload.filterName]: action.payload.filterData,
					},
				};
			} else {
				return { ...state, commonFilterSource: action.payload.filterData };
			}
		default:
			return state;
	}
};
