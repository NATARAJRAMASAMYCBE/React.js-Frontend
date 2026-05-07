export const CommonReducerConstants = {
	setAppTheme: 'SET_APP_THEME',
	setLoggedUserData: 'SET_LOGGED_USER_DATA',
	setSideNavBarList: 'SET_SIDE_NAVBAR_LIST_DATA',
	setCountryList: 'SET_COUNTRY_LIST',
	setLoadTypeList: 'SET_LOAD_TYPE_LIST',
	setPostToMyAllianceList: 'SET_POST_TO_MY_ALLIANCE_LIST',
	setAllGridSettings: 'SET_ALL_GRID_SETTINGS',
	setCommonGridFilter: 'SET_COMMON_GRID_FILTER',
	setResetCommonGridFilter: 'SET_RESET_COMMON_GRID_FILTER',
	setUserPreference: 'SET_USER_PREFERENCE',
	setUserPreferenceSourceList: 'SET_USER_PREFERENCE_SOURCE_LIST',
	setSelectedUserPreference: 'SET_SELECTED_USER_PREFERENCE',
	setColumnSettings: 'SET_COLUMN_SETTINGS',
	setCommonFilterSource: 'SET_COMMON_FILTER_SOURCE',
	setRadiusFilterSource: 'SET_RADIUS_FILTER_DROP_DOWN_SOURCE',
	setCreateOrderVehicleList: 'SET_CREATE_ORDER_VEHICLE_LIST',
	setCustomerNameSource: 'SET_CUSTOMER_NAME_FOR_FILTER_SOURCE',
	setCompanyNameSource: 'SET_COMPANY_NAME_FOR_FILTER_SOURCE',
	setUserListData: 'SET_USER_LIST_DATA',
	setCreateOrder: 'SET_CREATE_ORDER',
	setCreateOrderVehicleModeSource: 'SET_CREATE_ORDER_VEHICLE_MODE_LIST',
	setAllAccessoryDropdownSource: 'SET_ALL_ACCESSORY_DROPDOWN_LIST',
	setAccessorialTotal: 'SET_ACCESSORIAL_TOTAL_RATE',
};

export const LoadPlannerReducerConstants = {
	setCustomerFilter: 'SET_CUSTOMER_FILTER_FOR_LOAD_PLANNER',
	setBookedByFilter: 'SET_BOOKED_BY_FILTER_FOR_LOAD_PLANNER',
	setOriginFilter: 'SET_ORIGIN_FILTER_FOR_LOAD_PLANNER',
	setDestinationFilter: 'SET_DESTINATION_FILTER_FOR_LOAD_PLANNER',
	setVehicleSizeFilter: 'SET_VEHICLE_SIZE_FILTER_FOR_LOAD_PLANNER',
	resetAllFilter: 'SET_RESET_ALL_FILTER_FOR_LOAD_PLANNER',
};

export const LoadPlannerTrackingReducerConstants = {
	setCustomerFilter: 'SET_CUSTOMER_FILTER_FOR_LOAD_PLANNER_TRACKING',
	setOriginFilter: 'SET_ORIGIN_FILTER_FOR_LOAD_PLANNER_TRACKING',
	setDestinationFilter: 'SET_DESTINATION_FILTER_FOR_LOAD_PLANNER_TRACKING',
	setVehicleSizeFilter: 'SET_VEHICLE_SIZE_FILTER_FOR_LOAD_PLANNER_TRACKING',
	resetAllFilter: 'SET_RESET_ALL_FILTER_FOR_LOAD_PLANNER_TRACKING',
};

export const VehicleMatchesReducerConstants = {
	setOfferVehicles: 'SET_OFFER_VEHICLES',
	setRadiusFilter: 'SET_RADIUS_FILTER_FOR_VEHICLE_MATCHES',
	setExcludedFilter: 'SET_EXCLUDED_FILTER_FOR_VEHICLE_MATCHES',
	setMatchTypeFilter: 'SET_MATCH_TYPE_FILTER_FOR_VEHICLE_MATCHES',
	setVehicleSizeFilter: 'SET_VEHICLE_SIZE_FILTER_FOR_VEHICLE_MATCHES',
	setTeamFilter: 'SET_TEAM_FILTER_FOR_VEHICLE_MATCHES',
	resetAllFilter: 'SET_RESET_ALL_FILTER_FOR_VEHICLE_MATCHES',
};

export const DispatchDetailsReducerConstants = {
	setShipmentDetails: 'SET_SHIPMENT_DETAILS',
	setOfferedRate: 'SET_OFFER_RATE',
};

export const DispatchedShipmentReducerConstants = {
	setCustomerFilter: 'SET_CUSTOMER_FILTER_FOR_DISPATCHED_SHIPMENTS',
	setBookedByFilter: 'SET_BOOKED_BY_FILTER_FOR_DISPATCHED_SHIPMENTS',
	setOriginFilter: 'SET_ORIGIN_FILTER_FOR_DISPATCHED_SHIPMENTS',
	setDestinationFilter: 'SET_DESTINATION_FILTER_FOR_DISPATCHED_SHIPMENTS',
	setVehicleSizeFilter: 'SET_VEHICLE_SIZE_FILTER_FOR_DISPATCHED_SHIPMENTS',
	resetAllFilter: 'SET_RESET_ALL_FILTER_FOR_DISPATCHED_SHIPMENTS',
};

export const BrokeredShipmentReducerConstants = {
	setCustomerFilter: 'SET_CUSTOMER_FILTER_FOR_BROKERED_SHIPMENTS',
	setOriginFilter: 'SET_ORIGIN_FILTER_FOR_BROKERED_SHIPMENTS',
	setDestinationFilter: 'SET_DESTINATION_FILTER_FOR_BROKERED_SHIPMENTS',
	setVehicleSizeFilter: 'SET_VEHICLE_SIZE_FILTER_FOR_BROKERED_SHIPMENTS',
	resetAllFilter: 'SET_RESET_ALL_FILTER_FOR_BROKERED_SHIPMENTS',
};

export const DriverInSightsReducerConstants = {
	setDriverInsightFilterSource: 'SET_DRIVER_INSIGHT_FOR_FILTER_SOURCE',
	setStatusFilter: 'SET_STATUS_FILTER_FOR_DRIVER_INSIGHTS',
	setDateRangeFilter: 'SET_DATE_RANGE_FILTER_FOR_DRIVER_INSIGHTS',
	resetAllFilter: 'SET_RESET_ALL_FILTER_FOR_DRIVER_INSIGHTS',
};

export const DriverReportCardReducerConstants = {
	setDriverReportCardFilterSource: 'SET_DRIVER_REPORT_CARD_FOR_FILTER_SOURCE',
	setDateRangeFilter: 'SET_DATE_RANGE_FILTER_FOR_DRIVER_REPORT_CARD',
	resetAllFilter: 'SET_RESET_ALL_FILTER_FOR_DRIVER_REPORT_CARD',
};

export const LoginHistoryReducerConstants = {
	setCustomerNameFilter: 'SET_CUSTOMER_NAME_FOR_FILTER_SOURCE',
	setCompanyNameFilter: 'SET_COMPANY_NAME_FOR_FILTER_SOURCE',
	resetAllFilter: 'SET_RESET_FILTER_FOR_LOGIN_HISTORY',
};

export const QuoteReducerConstants = {
	setCustomerFilter: 'SET_CUSTOMER_FILTER_FOR_QUOTE',
	setOriginFilter: 'SET_ORIGIN_FILTER_FOR_QUOTE',
	setDestinationFilter: 'SET_DESTINATION_FILTER_FOR_QUOTE',
	setVehicleSizeFilter: 'SET_VEHICLE_SIZE_FILTER_FOR_QUOTE',
	resetAllFilter: 'SET_RESET_ALL_FILTER_FOR_QUOTE',
};

export const AdminToolsReducerConstants = {
	setVehicleMatchGlobalSettings: 'SET_VEHICLE_MATCH_GLOBAL_SETTINGS',
};
