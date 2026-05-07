import _ from 'lodash';
import { UserListConstants } from '../constants/common-constants';
import { CommonReducerConstants } from '../constants/reducer-contants';
import { AllGridNameModel, CommandCentreNavigationModel, LoadPlannerNavigationModel } from '../data-model/common-data-model';
import { bringLoggedUserFirstById, checkSideNavBarList, getLoggedUserId, getUserData, setUserdata } from '../helpers/utils';
import {
	getAllAccessoryDropdownSource,
	getAllUsersList,
	getAllVehicleModeSource,
	getAllVehicleSource,
	getBookedByLookup,
	getCompanyListLookup,
	getCountriesLookup,
	getCustomerListLookup,
	getCustomersLookup,
	getLoadTypeSource,
	getLoginUserDetails,
	getPostToMyAllianceSource,
	getStateMatrixLookup,
	getUserRoleList,
	getVehicleSizeLookup,
	getVehicleTypeLookup,
} from '../services/common-service';
import { toastError } from '../services/toast-service';
import {
	MatchTypeDropDownSource,
	RadiusDropDownSource,
	ShowExcludedDropDownSource,
	TeamDropDownSource,
} from '../settings/drop-down-source';

export const saveColumnData =
	(gridData, customGridModel, gridName, isAction = true) =>
	async (dispatch, getState) => {
		const reduxGridData = getState().commonState?.allGridSettings?.[gridName]?.columnSettings;
		if (reduxGridData) {
			const copyReduxGridData = _.cloneDeep(reduxGridData);
			const copyCustomGridModel = _.cloneDeep(customGridModel);
			const sortedGridData = _.sortBy(gridData, (sortList) => sortList.orderIndex);
			const copyGridData = _.cloneDeep(sortedGridData);

			if (gridData?.length === customGridModel?.length) {
				_.each(copyGridData, (x) => {
					const results = _.find(copyReduxGridData, (y) => x.id === y.id);
					if (results) {
						results.width = x.width;
						results.orderIndex = x.orderIndex;
						results.hidden = x.hidden;
						results.template = x.template;
					}
				});

				const sortedCopyReduxGridData = _.sortBy(copyReduxGridData, (sortList) => sortList.orderIndex);

				_.each(sortedCopyReduxGridData, (x, i) => {
					x.orderIndex = i;
					const results = _.find(copyCustomGridModel, (y) => x.id === y.id);
					if (results) {
						x.template = results.template;
					}
				});

				dispatch({
					type: CommonReducerConstants.setAllGridSettings,
					payload: { data: sortedCopyReduxGridData, gridName: gridName, fieldName: 'columnSettings' },
				});
			} else {
				const visibleColumns = _.filter(copyReduxGridData, ['hidden', false]);
				const hiddenColumns = _.filter(copyReduxGridData, ['hidden', true]);

				if (isAction) {
					_.remove(visibleColumns, { template: 'ACTION' });
				}

				_.each(sortedGridData, (x) => {
					const results = _.find(visibleColumns, (y) => x.id === y.id);
					if (results) {
						results.width = x.width;
						results.orderIndex = x.orderIndex;
						results.hidden = x.hidden;
					}
				});

				const mergedSortedData = _.sortBy(visibleColumns, (sortList) => sortList.orderIndex);
				const mergedData = _.concat(mergedSortedData, hiddenColumns);
				const lastIndex = _.findLastIndex(copyCustomGridModel, ['template', 'ACTION']);

				if (lastIndex !== -1) {
					mergedData.push(copyCustomGridModel[lastIndex]);
				}

				_.each(mergedData, (x, i) => {
					x.orderIndex = i;
					const results = _.find(copyCustomGridModel, (y) => x.id === y.id);
					if (results) {
						x.template = results.template;
					}
				});

				dispatch({
					type: CommonReducerConstants.setAllGridSettings,
					payload: { data: mergedData, gridName: gridName, fieldName: 'columnSettings' },
				});
			}
		} else {
			const preparedData = gridData.map((column, index) => {
				return {
					id: column.id,
					field: column.field,
					title: column.title,
					template: customGridModel[index].template,
					width: column.width || customGridModel[index].width,
					orderIndex: column.orderIndex,
					hidden: column.hidden,
					sortable: column.sortable,
				};
			});
			const sortedData = _.sortBy(preparedData, (sortList) => sortList.orderIndex);
			dispatch({
				type: CommonReducerConstants.setAllGridSettings,
				payload: { data: sortedData, gridName: gridName, fieldName: 'columnSettings' },
			});
		}
	};

export const setGridSortingData = (data, gridName) => async (dispatch) => {
	let results = null;
	if (data?.sortingColumns) {
		results = {
			sortingColumns: data?.sortingColumns,
			sortingDirection: data?.sortingDirection,
		};
	} else if (data?.field) {
		results = {
			sortingColumns: data?.field,
			sortingDirection: data?.dir,
		};
	}
	dispatch({ type: CommonReducerConstants.setAllGridSettings, payload: { data: results, gridName: gridName, fieldName: 'sortList' } });
};

export const setAllGridColumnAndSortingSource = () => async (dispatch) => {
	dispatch({ type: CommonReducerConstants.setAllGridSettings, payload: _.cloneDeep(AllGridNameModel) });
};

export const setLoggedUserRedux = (data) => async (dispatch, getState) => {
	const currentRoute = window.location.pathname;
	const sideNavBarData = currentRoute.includes('command-center')
		? _.cloneDeep(CommandCentreNavigationModel)
		: _.cloneDeep(LoadPlannerNavigationModel);
	const reduxData = getState().commonState?.loggedUserData;
	const storageData = getUserData();

	if (data) {
		dispatch({ type: CommonReducerConstants.setLoggedUserData, payload: data });
		dispatch({ type: CommonReducerConstants.setSideNavBarList, payload: sideNavBarData });
		setUserdata(data);
	} else if (storageData) {
		if (!reduxData) {
			const list = checkSideNavBarList(storageData.roles);
			dispatch({ type: CommonReducerConstants.setSideNavBarList, payload: list });
			dispatch({ type: CommonReducerConstants.setLoggedUserData, payload: storageData });
		}
	} else {
		const userId = getLoggedUserId();
		const responseData = await getLoginUserDetails(userId);
		if (responseData.data.value.isValidUser) {
			const list = checkSideNavBarList(responseData.data.value.roles);
			dispatch({ type: CommonReducerConstants.setSideNavBarList, payload: list });
			dispatch({ type: CommonReducerConstants.setLoggedUserData, payload: responseData.data.value });
			setUserdata(responseData.data.value);
		}
	}
};

export const setCreateOrder = (value) => async (dispatch) => {
	dispatch({ type: CommonReducerConstants.setCreateOrder, payload: value });
};

export const setLoggedUserRedux1 = (data) => async (dispatch, getState) => {
	if (data) {
		const list = checkSideNavBarList(data.roles);
		dispatch({ type: CommonReducerConstants.setLoggedUserData, payload: data });
		dispatch({ type: CommonReducerConstants.setSideNavBarList, payload: list });
		setUserdata(data);
	} else {
		const loggedUserData = getState().commonState.loggedUserData;
		if (!loggedUserData) {
			const userId = getLoggedUserId();
			const responseData = await getLoginUserDetails(userId);
			if (responseData.data.value.isValidUser) {
				const list = checkSideNavBarList(responseData.data.value.roles);
				dispatch({ type: CommonReducerConstants.setSideNavBarList, payload: list });
				dispatch({ type: CommonReducerConstants.setLoggedUserData, payload: responseData.data.value });
				setUserdata(responseData.data.value);
			}
		}
	}
};

export const setSideNavigationRedux = (data) => (dispatch) => {
	const list = checkSideNavBarList(data.roles);
	dispatch({ type: CommonReducerConstants.setSideNavBarList, payload: list });
};

export const setAppTheme = (data) => (dispatch) => {
	dispatch({ type: CommonReducerConstants.setAppTheme, payload: data ? data : 'light' });
};

export const setCustomerFilterSource =
	(isApiCall = false) =>
	async (dispatch, getState) => {
		const stateData = getState().commonState.commonFilterSource?.customerFilterSource;
		if (!stateData || isApiCall) {
			const response = await getCustomersLookup();
			try {
				if (response.data) {
					const sortedData = _.sortBy(response.data, (sortList) => sortList.value);
					const uniqData = _.uniqBy(sortedData, 'value');
					const results = _.remove(uniqData, (list) => {
						return list.value && list.id;
					});
					dispatch({
						type: CommonReducerConstants.setCommonFilterSource,
						payload: { filterData: results, filterName: 'customerFilterSource' },
					});
				}
			} catch (error) {
				toastError(error);
			}
		}
	};

export const setBookedByFilterSource =
	(isApiCall = false) =>
	async (dispatch, getState) => {
		const state = getState();
		const stateData = state.commonState.commonFilterSource?.bookedByFilterSource;
		if (!stateData || isApiCall) {
			const loggedUserDetails = state.commonState?.loggedUserData || {};
			const loggedInUserId = loggedUserDetails?.bidAppUserId;
			const response = await getBookedByLookup();
			try {
				const data = Array.isArray(response?.data) ? response.data : [];
				if (!data.length) return;
				const orderedUsers = bringLoggedUserFirstById(data, loggedInUserId, 'bidAppUserId', 'value');
				dispatch({
					type: CommonReducerConstants.setCommonFilterSource,
					payload: { filterData: orderedUsers, filterName: 'bookedByFilterSource' },
				});
			} catch (error) {
				toastError(error);
			}
		}
	};

export const setStateMatrixFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.stateFilterSource;
	if (!stateData) {
		const response = await getStateMatrixLookup();
		try {
			if (response.data) {
				dispatch({
					type: CommonReducerConstants.setCommonFilterSource,
					payload: { filterData: response.data, filterName: 'stateFilterSource' },
				});
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setVehicleSizeFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.vehicleSizeSource;
	if (!stateData) {
		const response = await getVehicleSizeLookup();
		try {
			if (response.data) {
				const filterData = _.sortBy(response.data, (sortList) => sortList.value);
				dispatch({
					type: CommonReducerConstants.setCommonFilterSource,
					payload: { filterData: filterData, filterName: 'vehicleSizeSource' },
				});
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setVehicleTypeFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.vehicleTypeSource;
	if (!stateData) {
		const response = await getVehicleTypeLookup();
		try {
			if (response.data) {
				const filterData = _.sortBy(response.data, (sortList) => sortList.value);
				dispatch({
					type: CommonReducerConstants.setCommonFilterSource,
					payload: { filterData: filterData, filterName: 'vehicleTypeSource' },
				});
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setCountryDropDownSource = (data) => async (dispatch) => {
	if (data) {
		dispatch({ type: CommonReducerConstants.setCountryList, payload: data });
	} else {
		const response = await getCountriesLookup();
		try {
			if (response.data) {
				dispatch({ type: CommonReducerConstants.setCountryList, payload: response.data });
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setRadiusFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.radiusSource;
	if (!stateData) {
		dispatch({
			type: CommonReducerConstants.setCommonFilterSource,
			payload: { filterData: RadiusDropDownSource, filterName: 'radiusSource' },
		});
	}
};

export const setExcludedFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.excludeSource;
	if (!stateData) {
		dispatch({
			type: CommonReducerConstants.setCommonFilterSource,
			payload: { filterData: ShowExcludedDropDownSource, filterName: 'excludeSource' },
		});
	}
};

export const setMatchTypeFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.matchTypeSource;
	if (!stateData) {
		dispatch({
			type: CommonReducerConstants.setCommonFilterSource,
			payload: { filterData: MatchTypeDropDownSource, filterName: 'matchTypeSource' },
		});
	}
};

export const setTeamFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.teamSource;
	if (!stateData) {
		dispatch({
			type: CommonReducerConstants.setCommonFilterSource,
			payload: { filterData: TeamDropDownSource, filterName: 'teamSource' },
		});
	}
};

export const setCreateOrderVehicleSource = () => async (dispatch, getState) => {
	let state = getState().commonState.createOrderVehicleListSource;
	if (!state) {
		const response = await getAllVehicleSource();
		try {
			if (response.data) {
				const data = _.sortBy(response.data, (sortList) => sortList.vehicleSize);
				dispatch({ type: CommonReducerConstants.setCreateOrderVehicleList, payload: data });
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setLoadTypeDropDownSource = () => async (dispatch, getState) => {
	let state = getState().commonState.loadTypeSource;
	if (!state) {
		const response = await getLoadTypeSource();
		try {
			if (response.data) {
				const data = _.sortBy(response.data, (sortList) => sortList.value);
				dispatch({ type: CommonReducerConstants.setLoadTypeList, payload: data });
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setPostToMyAllianceDropDownSource = () => async (dispatch, getState) => {
	let state = getState().commonState.postToMyAllianceSource;
	if (!state) {
		const response = await getPostToMyAllianceSource();
		try {
			if (response.data) {
				const data = _.sortBy(response.data, (sortList) => sortList.value);
				dispatch({ type: CommonReducerConstants.setPostToMyAllianceList, payload: data });
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setCustomerNameFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.customerNameFilterSource;
	if (!stateData) {
		const response = await getCustomerListLookup();
		try {
			if (response.data) {
				const filterData = _.sortBy(response.data, (sortList) => sortList.value);
				dispatch({
					type: CommonReducerConstants.setCommonFilterSource,
					payload: { filterData: filterData, filterName: 'customerNameFilterSource' },
				});
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setCompanyNameFilterSource = () => async (dispatch, getState) => {
	const stateData = getState().commonState.commonFilterSource?.companyNameFilterSource;
	if (!stateData) {
		const response = await getCompanyListLookup();
		try {
			if (response.data) {
				const filterData = _.sortBy(response.data, (sortList) => sortList.value);
				dispatch({
					type: CommonReducerConstants.setCommonFilterSource,
					payload: { filterData: filterData, filterName: 'companyNameFilterSource' },
				});
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setAllActiveUserData = () => async (dispatch, getState) => {
	let stateData = getState().commonState.commonFilterSource?.usersListData;
	if (!stateData) {
		const response = await getAllUsersList();
		try {
			const { data: users } = response;
			if (Array.isArray(response?.data)) {
				const nonEmpty = users.filter((users) => typeof users.fullName === 'string' && users.fullName.trim().length);
				const unique = _.uniqBy(nonEmpty, 'fullName');
				const filterData = _.sortBy(unique, 'fullName');
				dispatch({
					type: CommonReducerConstants.setCommonFilterSource,
					payload: { filterData: filterData, filterName: 'usersListData' },
				});
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setUserRolesData = () => async (dispatch, getState) => {
	let stateData = getState().commonState.commonFilterSource?.userRoleList;
	if (!stateData) {
		const response = await getUserRoleList();

		try {
			const { data: roles } = response;
			if (Array.isArray(roles)) {
				const selectedRoles = roles.filter((r) => r.roleName === UserListConstants.bidAppRoleUser);
				const payloadData = {
					data: roles,
					fixedRoleData: selectedRoles,
				};
				dispatch({
					type: CommonReducerConstants.setCommonFilterSource,
					payload: { filterData: payloadData, filterName: 'userRoleList' },
				});
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setCreateOrderVehicleModeSource = () => async (dispatch, getState) => {
	let state = getState().commonState.createOrderVehicleModeSource;
	if (!state) {
		const response = await getAllVehicleModeSource();
		try {
			if (response.data) {
				const data = _.sortBy(response.data, (sortList) => sortList.mode);
				dispatch({ type: CommonReducerConstants.setCreateOrderVehicleModeSource, payload: data });
			}
		} catch (error) {
			toastError(error);
		}
	}
};

export const setAllAccessoryDropdownSource =
	(isApiCall = false) =>
	async (dispatch, getState) => {
		let state = getState().commonState.allAccessoryDropdownSource;
		if (!state || isApiCall) {
			const response = await getAllAccessoryDropdownSource();
			try {
				if (response.data) {
					const data = _.sortBy(response.data, (sortList) => sortList.name);
					dispatch({ type: CommonReducerConstants.setAllAccessoryDropdownSource, payload: data });
				}
			} catch (error) {
				toastError(error);
			}
		}
	};

export const setAccessorialTotal = (value) => async (dispatch) => {
	dispatch({ type: CommonReducerConstants.setAccessorialTotal, payload: value });
};
