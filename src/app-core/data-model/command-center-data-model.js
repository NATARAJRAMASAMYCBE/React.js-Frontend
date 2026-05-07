import { CommonConstants } from '../constants/common-constants';
import { DateRangeDropDownSource } from '../settings/drop-down-source';

export const DashboardStatusListModel = [
	{
		title: 'Presented',
		name: 'new',
		todayValue: 0,
		yesterdayValue: 0,
	},
	{
		title: 'Placed',
		name: 'placed',
		todayValue: 0,
		yesterdayValue: 0,
	},
	{
		title: 'Awarded',
		name: 'awards',
		todayValue: 0,
		yesterdayValue: 0,
	},
	{
		title: 'Expired',
		name: 'expired',
		todayValue: 0,
		yesterdayValue: 0,
	},
	{
		title: 'Declined',
		name: 'declined',
		todayValue: 0,
		yesterdayValue: 0,
	},
	{
		title: 'Auto-No',
		name: 'autoNo',
		todayValue: 0,
		yesterdayValue: 0,
	},
];

export const DriverInsightDetailGridPayload = {
	skipCount: 0,
	resultsPerPage: 0,
	searchText: '',
	sortingColumns: '',
	sortingDirection: '',
};

export const DriverInsightDetailFilterModel = {
	status: [],
	dateRange: {
		fromDate: null,
		toDate: null,
	},
};

export const DriverInsightsGridPayload = {
	skipCount: 0,
	resultsPerPage: 0,
	searchText: '',
	sortingColumns: '',
	sortingDirection: '',
};

export const DriverReportCardGridPayload = {
	skipCount: 0,
	resultsPerPage: 0,
	searchText: '',
	sortingColumns: '',
	sortingDirection: '',
	dateRange: Number(DateRangeDropDownSource[0].value),
};

export const DriverReportCardFilterModel = {
	dateRange: Number(DateRangeDropDownSource[0].value),
};

export const DriverReportCardDetailGridPayload = {
	skipCount: 0,
	resultsPerPage: 0,
	searchText: '',
	sortingColumns: '',
	sortingDirection: '',
};

export const CustomerListGridPayload = {
	skipCount: 0,
	resultsPerPage: 0,
	searchText: '',
	sortingColumns: '',
	sortingDirection: '',
};

export const LoginHistoryListGridPayload = {
	skipCount: 0,
	resultsPerPage: 0,
	searchText: '',
	sortingColumns: '',
	sortingDirection: '',
};

export const LoginHistoryFilterModel = {
	customerName: [],
	companyName: [],
};

export const CustomerListFilterModel = {
	companyName: [],
};

export const UserListGridPayload = {
	skipCount: 0,
	resultsPerPage: 0,
	searchText: '',
	sortingColumns: '',
	sortingDirection: '',
};

export const UserFormPayload = {
	id: '',
	givenName: '',
	surname: '',
	fullName: '',
	mail: '',
	roles: [],
	bidAppUserId: 0,
	sylectusUserId: '',
	phoneNumber: '',
	isValidUser: '',
	vehicleModeId: 0,
	mode: '',
	lastLoginDateTime: '',
	userLoginCount: '',
	createdBy: '',
	modifiedBy: '',
};

export const UserFormProps = {
	showUserForm: false,
	selectedUserId: null,
	formType: CommonConstants.addForm,
};

export const AccessorialGridPayload = {
	skipCount: 0,
	resultsPerPage: 0,
	searchText: '',
	sortingColumns: '',
	sortingDirection: '',
};

export const AccessorialFormProps = {
	showAcessorialForm: false,
	selectedAcessorialId: null,
	formType: CommonConstants.addAccessoryForm,
};

export const AcessorialFormPayload = {
	accessorial_Id: 0,
	name: '',
	quantity: '',
	price: '',
	isEnabled: true,
};

export const summaryCards = ['Opportunities', 'Quote Opps'];

export const DashboardWidgetsDataModel = {
	apiShipments: [],
	totalApiShipments: '',
	apiShipmentsChange: '',
	userCreatedData: [],
	totalUserCreatedData: '',
	userCreatedDataChange: '',
};

export const FleetOverviewChartDataKey = {
	ins: 'inService',
	unc: 'unconfirmed',
	oos: 'outOfService',
	oal: 'onALoad',
};

export const FleetOverviewChartData = [
	{ type: 'ins', label: 'In Service', value: 0, color: 'var(--inservice-color)' },
	{ type: 'unc', label: 'Unconfirmed', value: 0, color: 'var(--unconfirmed-color)' },
	{ type: 'oos', label: 'Out of Service', value: 0, color: 'var(--out-of-service-color)' },
	{ type: 'oal', label: 'On a Load', value: 0, color: 'var(--primary-light-color)' },
];

export const BidLineChartData = {
	title: 'Bid App Current Data',
	labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
	series: [
		{
			name: 'HOD Avg',
			data: [],
			color: 'var(--link-color)',
		},
		{
			name: 'Daily Avg',
			data: [],
			color: 'var(--message-icon-color)',
		},
	],
};

export const WeekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
