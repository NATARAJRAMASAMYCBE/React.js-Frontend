import { GridNameConstants } from '../constants/common-constants';
import { deleteRecord, getRecord, postRecord } from './http-common-service';

export const postLogin = (inputData) => {
	return postRecord(`auth/login`, inputData);
};

export const postRegister = (inputData) => {
	return postRecord(`auth/register`, inputData);
};

export const getIsUserLoggedIn = () => {
	return getRecord(`auth/me`);
};

export const userLogout = () => {
	return postRecord(`auth/logout`);
};

export const getLoginUserDetails = async (userId) => {
	return await getRecord(`Users/LoginUserDetail/${userId}`);
};

export const updateDarkModeSetting = (inputData) => {
	return postRecord(`Users/UpdateDarkModeSetting`, inputData);
};

export const getVehicleMatchesGridRecords = (inputData, moduleName) => {
	if (moduleName === GridNameConstants.loadPlanner) {
		return postRecord(`Vehicle/MatchedVehicle`, inputData);
	} else {
		return postRecord(`Vehicle/MatchedVehicleForTrackingGrid`, inputData);
	}
};

export const getProcessedVehicleMatchesForLoad = (inputData) => {
	return postRecord(`Vehicle/ProcessVehiclesMatchForLoad`, inputData);
};

export const getLocationByZip = (inputData) => {
	return postRecord(`LoadPlanner/LocationByZip`, inputData);
};

export const postCreateOrder = (inputData) => {
	return postRecord(`LoadPlanner/SubmitAddOpportunity`, inputData);
};

export const postUpdateOrder = (inputData) => {
	return postRecord(`LoadPlanner/SubmitUpdateOpportunity`, inputData);
};

export const getAddressBookGridRecords = (inputData) => {
	return postRecord(`CommandCenter/GetCutomersAddressDetails`, inputData);
};

export const getShipmentDetailsById = (shipmentLoadsId) => {
	return getRecord(`LoadPlanner/GetShipmentLoadInformation/${shipmentLoadsId}`);
};

export const getDispatchedSummaryRecordById = (shipmentLoadId) => {
	return getRecord(`LoadPlanner/GetShipmentDispatchSummary/${shipmentLoadId}`);
};

export const getBrokeredShipmentRecordById = (shipmentLoadId) => {
	return getRecord(`LoadPlanner/GetBrokeredShipmentLoadsDetails/${shipmentLoadId}`);
};

export const postPRONumber = (shipmentNumber) => {
	return postRecord(`LoadPlanner/CreateOrder/${shipmentNumber}`, {});
};

export const postBrokeredShipment = (inputData) => {
	return postRecord(`LoadPlanner/PostOrder`, inputData);
};

export const postDirectDispatchShipment = (inputData) => {
	return postRecord(`LoadPlanner/DirectDispatchShipmentLoad`, inputData);
};

export const postFinalDispatchShipment = (inputData) => {
	return postRecord(`LoadPlanner/FinalDispatchShipmentLoad`, inputData);
};

export const getQuoteDetailsById = (shipmentLoadsId) => {
	return getRecord(`LoadPlanner/GetQuoteDetails/${shipmentLoadsId}`);
};

export const updateShipmentAccessorial = (inputData) => {
	return postRecord(`Accessorial/UpdateShipmentAccessorials`, inputData);
};

export const deleteShipmentAccessorial = (accessorialId) => {
	return deleteRecord(`Accessorial/DeleteShipmentAccessorial/${accessorialId}`);
};

// DropDown

export const getAllVehicleSource = async () => {
	return await getRecord(`LoadPlanner/GetVehicleSize`);
};

export const getAllVehicleModeSource = async () => {
	return await getRecord(`vehicle/GetVehicleMode`);
};

export const getLoadTypeSource = async () => {
	return await getRecord(`LoadPlanner/LoadTypes`);
};

export const getPostToMyAllianceSource = async () => {
	return await getRecord(`LoadPlanner/GetAlliances`);
};

export const getAuthCompanySource = (inputData) => {
	return getRecord(`CustomerApp/GetAuthCompanyNames/${inputData}`);
};

export const getCustomerAddressSource = (inputData) => {
	return getRecord(`CustomerApp//GetCutomersAddressForAutoFill/${inputData}`);
};

export const getContactSource = (inputData) => {
	return getRecord(`CommandCenter/GetCustomerContactByCode/${inputData}`);
};

export const getAllAccessoryDropdownSource = async () => {
	return await getRecord(`Accessorial/GetAll`);
};
// End

// Filters

export const getCustomersLookup = async () => {
	return await getRecord(`Customer/GetCustomersLookup`);
};

export const getBookedByLookup = async () => {
	return await getRecord(`Users/GetUserLookupForFilter`);
};

export const getStateMatrixLookup = async () => {
	return await getRecord(`StateMatrix/GetStatesLookup`);
};

export const getVehicleSizeLookup = async () => {
	return await getRecord(`Vehicle/GetVehicleSizeLookup`);
};

export const getVehicleTypeLookup = async () => {
	return await getRecord(`Vehicle/VehicleTypeLookup`);
};

export const getCountriesLookup = async () => {
	return getRecord(`Location/CountriesLookup`);
};

export const getCustomerListLookup = async () => {
	return await postRecord(`CustomerApp/GetCustomerNamesForFilter`);
};

export const getCompanyListLookup = async () => {
	return await postRecord(`CustomerApp/GetCompanyNamesForFilter`);
};

export const getAllUsersList = async () => {
	return await getRecord(`Users/GetUsersAsync`);
};

export const getUserRoleList = async () => {
	return await getRecord(`Users/Roles`);
};
// End
