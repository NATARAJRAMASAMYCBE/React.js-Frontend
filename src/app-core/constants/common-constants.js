import { FreightDimensionMaxLengthEnum, VehicleMatchScreenEnum } from '../enums/common-enum';

export const CommonConstants = {
	appVersion: 'v1.1.1',
	origin: 'origin',
	destination: 'destination',
	addForm: 'addForm',
	updateForm: 'updateForm',
	deleteNotification: 'Delete Notification',
	deleteAllNotifications: 'Delete All Notifications',
	recordDeletedSuccess: 'Record Deleted Successfully.',
	APIErrorMessage: 'Something went wrong, Try again.',
	serverErrorMessage: 'Internal server error.',
	sessionErrorMessage: 'Your session has timed out. Please login again.',
	permissionErrorMessage: 'You do not have permission to access this module.',
	settingPermissionErrorMessage: 'You do not have permission to access this setting.',
	gridsSearchErrorMessage: 'Requires a minimum of 3 characters to be entered ',
	deleteConformationMessage: 'Do you want to delete this record?',
	deleteAllNotificationMessage: 'Do you want to delete all the notifications?',
	loginErrorMessage: "Need Admin approval. You don't have permission to access the Command Center Application. Please contact Admin.",
	reserveSuccessMessage: 'Vehicle has been reserved successfully.',
	releaseSuccessMessage: 'Vehicle hes been released successfully.',
	turndownSuccessMessage: 'Vehicle has been turned Down successfully.',
	deleteNotificationSuccessMessage: 'All notifications has been deleted successfully by',
	deleteSelected: 'Delete Selected',
	removeVehicles: 'Remove Vehicles',
	loading: 'Loading...',
	NoRecordsAvailable: 'No records available',
	dataLoadingError: 'Data loading error. Please reload the page.',
	deliveryDateError: 'Delivery date should be equal or greater than pickup date',
	messageField: 'RedirectToLoginMessage',
	userLoggedOut: 'You are signed out successfully',
	userSignIn: 'Please sign in to access this application',
	userUnauthorized: 'You are not authorized to view this page. Please re-login',
	bidTimeout: 'Bid App - Bid Submission Timeout!. Please try again.',
	undoShipmentSuccess: 'Record Restored Successfully.',
	watchListed: 'Watchlisted',
	dimensionMaxCountMessage: `We can add maximum ${FreightDimensionMaxLengthEnum.value} dimensions.`,
	dimensionFormError: 'Please fill all the fields.',
	formErrorMessage: 'Please fill all the mandatory fields.',
	commandCenter: 'command-center',
	loadPlanner: 'load-planner',
	bidApp: 'bid-app',
	dispatchDetails: 'dispatch-details',
	dispatchOrder: 'dispatch-order',
	dispatchConformation: `Do you want to wait for the driver's confirmation?`,
	deleteConformationTitle: 'Confirmation Message',
	driverInsightsDetailList: 'driver-insights-detail-list',
	driverReportCardDetailList: 'driver-report-card-detail-list',
	loginHistoryList: 'login-history-list',
	userList: 'userList',
	addSyslectusIdError: 'Sylectus User ID is missing. Please add your Sylectus User ID and try again',
	sameAddressError: 'Origin and destination addresses must be different',
	emptyGuide: '00000000-0000-0000-0000-000000000000',
	createAction: 'create',
	updateAction: 'update',
	deployAction: 'deploy',
	addAccessoryForm: 'addAccessoryForm',
	updateAccessoryForm: 'updateAccessoryForm',
	updatedSuccessfully: 'Updated Successfully',
};

export const DateTimeConstants = {
	dateTimeFormat: 'MM/DD/YYYY HH:mm:ss',
	gridDateFormat: 'MM/DD/YYYY HH:mm:ss z',
	usCanadaEasternTime: 'America/New_York',
};

export const VehicleStateEventConstants = {
	reserveSuccess: 'RESERVE_SUCCESS',
	releaseSuccess: 'RELEASE_SUCCESS',
	turnDownSuccess: 'TURNDOWN_SUCCESS',
	signalReserve: 'SIGNAL_RESERVE',
	signalRelease: 'SIGNAL_RELEASE',
	signalTurndown: 'SIGNAL_TURNDOWN',
};

export const GridConstants = {
	aero: 'aero',
	XPOCustomer: 'xpo',
	activeAero: 'active aero',
	TMSSylectus: 'TMS-Sylectus',
};

export const AwardStatusConstants = {
	pending: 'Pending',
	accepted: 'Accepted',
	declined: 'Declined',
	expired: 'Expired',
	awardTimeExpired: 'Award Time Expired',
};

export const GlobalSearchConstants = {
	autoNo: 'AutoNo',
	awarded: 'Awarded',
	declined: 'Declined',
	deleted: 'Deleted',
	expired: 'Expired',
	placed: 'Placed',
	new: 'New',
	nestedView: 'NestedView',
	truckView: 'TruckView',
	watchlist: 'Watchlist',
	bidMatches: 'bidMatches',
	watchListMatches: 'watchListMatches',
	counterOffer: 'Counter Offer',
	rejected: 'Rejected',
	accepted: 'Accepted',
	error: 'Error',
};

export const FormValidationConstants = {
	requiredField: 'This field is required',
	phoneNumber: 'Please enter valid phone number',
	emailAddress: 'Enter a valid email address',
};

export const TeamSizeConstants = {
	single: 'Single',
	team: 'Team',
	relay: 'Relay',
};

export const SearchPlaceholderConstants = {
	searchByRefNo: 'Search by Ref No',
	searchByRefOrProNo: 'Search by Ref/Pro No',
	searchByKeyword: 'Search by Keyword',
	bidMatches: 'Search by Unit Number',
	vehicleView: 'Search by Unit Number or Driver Name',
	searchByDriverName: 'Search by Driver Name',
	searchByStreet: 'Search by Street',
	searchByProNo: 'Search by Pro No',
	searchByLoad: 'Search by Load',
};

export const GridNameConstants = {
	loadPlanner: 'loadPlanner',
	loadPlannerTracking: 'loadPlannerTracking',
	dispatchedShipments: 'dispatchedShipments',
	brokeredShipments: 'brokeredShipments',
	vehicleMatches: 'vehicleMatches',
	driverInsightsDetail: 'driverInsightsDetail',
	driverInsights: 'driverInsights',
	driverReportCard: 'driverReportCard',
	driverReportCardDetail: 'driverReportCardDetail',
	customerList: 'customerList',
	loginHistoryList: 'loginHistoryList',
	userList: 'userList',
	cutomerAddressBookList: 'customerAddressBookList',
	quoteList: 'quoteList',
	accessorialList: 'accessorialList',
};

export const DashboardConstants = {
	today: 'Today',
	yesterday: 'Yesterday',
	todayValue: 'todayValue',
	yesterdayValue: 'yesterdayValue',
};

export const TMSIdConstants = {
	xpo: 92923,
	activeAero: 126832,
};

export const UpdateShipmentLink = 'https://www.expedite.rxo.com/WebClient/ShipmentDetails/#/ShipmentDetails/';

export const ThemeSettingConstants = {
	liteThemeTurnOnMessage: 'Light Mode Theme Turned ON.',
	darkThemeTurnOnMessage: 'Dark Mode Theme Turned ON.',
};

export const UserPreferenceFormConstants = {
	addedMessage: 'Preference Added Successfully.',
	updatedMessage: 'Preference Updated Successfully.',
	duplicateNameMessage: 'Preference name is already exists.',
	deleteConformationMessage: 'Are you sure you want to remove this user preference?',
	deleteSuccessMessage: 'Preference Deleted Successfully.',
};

export const CountryConstants = {
	usa: 'USA',
	canada: 'CANADA',
	mexico: 'MEXICO',
};

export const CountryCodeConstants = {
	usa: 'US',
	canada: 'CA',
	mexico: 'MX',
};

export const ZoneConstants = {
	redZone: 'Red Zone',
	yellowZone: 'Yellow Zone',
	greenZone: 'Green Zone',
};

export const ZoneRadioButtonConstants = {
	red: 'Red',
	yellow: 'Yellow',
	green: 'Green',
};

export const ZoneStatusConstants = {
	red: 1,
	yellow: 2,
	green: 3,
};

export const LoadPlannerConstants = {
	thumbSelectionError: `You can't select more than 5 shipments.`,
};

export const DriverInsightsConstants = {
	accepted: 'accepted',
	missed: 'missed',
	rejected: 'rejected',
	unselected: 'unselected',
};

export const BrokerageNameConstants = {
	brokerageAllowed: 'Brokerage Allowed',
	approvalRequired: 'Approval Required',
	brokerageNotAllowed: 'Brokerage Not Allowed',
};

export const UserListConstants = {
	bidAppRoleUser: 'bidapp-role-user',
	bidAppRoleAdmin: 'bidapp-role-admin',
	userIdError: 'User is required',
	rolesError: 'Roles are required',
	updateSuccessMessage: 'User updated successfully',
	addedSuccessMessage: 'User added successfully',
	deleteSuccessMessage: 'User removed successfully',
	deleteConformationMessage: 'Are you sure you want to remove this user?',
};

export const BrokerageTypeConstants = {
	assetOnly: '( Asset Only )',
	approvalRequired: '( Approval Required )',
};

export const AccessorialListConstants = {
	addedSuccessMessage: 'Accessorial created successfully',
	updateSuccessMessage: 'Accessorial updated successfully',
};

export const ShipmentAccessorialConstants = {
	selectAccessorialMessage: 'Please select an Accessorial before saving',
	noAccessoriesEnabledMessage: 'No Accessorials are enabled',
	finishCurrentAccessorialMessage: 'Kindly finish saving the current Accessorial before adding another',
	allAccessoriesAddedMessage: 'All Enabled Accessories are already added',
	accessorialsAddedMessage: 'Accessorial added',
	accessorialsUpdatedMessage: 'Accessorial updated',
	failedToSaveAccessorialMessage: 'Failed to save Accessorial',
	accessorialDeletedMessage: 'Accessorial deleted',
	unSavedAccessorialRemovedMessage: 'Unsaved Accessorial removed',
	failedToDeleteAccessorialMessage: 'Failed to elete Accessorial',
};

export const VehicleMatchRadiusConstants = {
	title: 'Vehicle Match Radius',
	description: 'Enable users to override the default State Matrix radius when running Vehicle Match.',
	limitTitle: 'Limit vehicle match radius',
	limitDescription: 'Restrict search to a specific distance from pickup',
	maximumRadiusLabel: 'Maximum radius',
	distanceUnitMiles: 'miles',
	infoText: 'Vehicles outside the specified radius from the pickup location will be excluded from the match.',
	enabledMessage: 'Enabled vehicle match radius successfully',
	disabledMessage: 'Disabled vehicle match radius successfully',
};

export const VehicleMatchReRunControlConstants = {
	title: 'Vehicle Match Re-run Control',
	description: 'Prevent excessive vehicle match executions and control operational costs.',
	allowReRunTitle: 'Allow vehicle match re-run within a time limit',
	allowReRunDescription: 'Restrict frequent re-runs',
	timeLimitLabel: 'Time limit',
	timeUnitMinutes: 'minutes',
	infoText: 'Users can re-run vehicle match only after the specified time window. This helps control operational costs.',
	rerunTimeUpdateMessage: 'Updated vehicle match re-run control time limit successfully',
	enabledMessage: 'Enabled vehicle match re-run control successfully',
	disabledMessage: 'Disabled vehicle match re-run control successfully',
};

export const TimeBasedExclusionRulesConstants = {
	cardTitle: 'Time-Based Exclusion Rules',
	cardDescription: 'Configure rules to exclude trucks based on timing constraints.',
	pickupRuleLabel: 'Pickup Time Exclusion',
	deliveryRuleLabel: 'Delivery Time Exclusion',
	excludeSubTextPrefix: 'Exclude trucks that cannot',
	timeUnitHours: 'hours',
	pickupInfoText:
		'Trucks unable to reach the pickup location within the defined time window will be excluded from vehicle match results.',
	deliveryInfoText: 'Trucks unable to meet the required delivery time will be excluded from vehicle match results.',
	deliveryTimeUpdateMessage: 'Updated delivery exclusion time successfully',
	pickUpTimeUpdateMessage: 'Updated pickup exclusion time successfully',
	enabledPickup: 'Enabled pickup time exclusion successfully',
	enabledDelivery: 'Enabled delivery time exclusion successfully',
	disabledPickup: 'Disabled pickup time exclusion successfully',
	disabledDelivery: 'Disabled delivery time exclusion successfully',
};

export const VehicleMatchScreenConstants = {
	confirmPopuUpTitle: 'Confirm Vehicle Match Re-Run',
	runVehicleMatchTitle: 'Confirm Vehicle Match Run',
	reRunWarning: 'This vehicle match was run recently. Running it again may have additional operational impact.',
	optionalCriteriaInstruction: 'Please review and select any optional criteria before proceeding:',
	includeOOSText: 'Include Out of Service (OOS) Trucks',
	includeReservedTrucksText: 'Include Reserved Trucks',
	includeTrucksWithinText: 'Include trucks within',
	milesErrorMessage: `( Enter 1 - ${VehicleMatchScreenEnum.radiusLimit} )`,
	hoursErrorMessage: `( Enter 1 - ${VehicleMatchScreenEnum.hourLimit} )`,
	minutesErrorMessage: `( Enter 1 - ${VehicleMatchScreenEnum.minutesLimit} )`,
	enableVehicleMatchRadiusControlMessage: 'Radius setting is disabled by Admin and cannot be modified unless enabled by an Administrator',
	overrideRadiusInfoMessage:
		'The entered radius will apply only to the current vehicle match and will override the default State Matrix radius for this search.Matching results will be generated using the specified radius, and the State Matrix configuration will not be modified.',
	includeBeyondMiles: 'includeBeyondMiles',
};
