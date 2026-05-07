// import { processErrorResponse, processResponse } from '../helpers/process-response';
// import { deleteAsync, getAsync, postAsync, putAsync } from './http-client';

import axiosClient from './axios-layer';

// export const getRecord = async (inputURL, isVersionApi) => {
// 	try {
// 		let url = import.meta.env.VITE_API_GATEWAY;
// 		if (isVersionApi) {
// 			url = import.meta.env.VITE_API_GATEWAY.replace('/v1', '');
// 		}
// 		const response = await getAsync(`${url}/${inputURL}`);
// 		return processResponse(response);
// 	} catch (e) {
// 		return processErrorResponse(e);
// 	}
// };

// export const postRecord = async (inputURL, inputData) => {
// 	try {
// 		let url = import.meta.env.VITE_API_GATEWAY;
// 		const response = await postAsync(`${url}/${inputURL}`, inputData);
// 		return processResponse(response);
// 	} catch (e) {
// 		return processErrorResponse(e);
// 	}
// };

// export const putRecord = async (inputURL, inputData, isVersionApi) => {
// 	try {
// 		let url = import.meta.env.VITE_API_GATEWAY;
// 		if (isVersionApi) {
// 			url = import.meta.env.VITE_API_GATEWAY.replace('/v1', '');
// 		}
// 		const response = await putAsync(`${url}/${inputURL}`, inputData);
// 		return processResponse(response);
// 	} catch (e) {
// 		return processErrorResponse(e);
// 	}
// };

// export const deleteRecord = async (inputURL, payload) => {
// 	try {
// 		const response = await deleteAsync(`${import.meta.env.VITE_API_GATEWAY}/${inputURL}`, payload);
// 		return processResponse(response);
// 	} catch (e) {
// 		return processErrorResponse(e);
// 	}
// };

// import { processErrorResponse, processResponse } from '../helpers/process-response';
// import { deleteAsync, getAsync, postAsync, putAsync } from './http-client';

// const getBaseUrl = () => import.meta.env.VITE_API_GATEWAY;

// const requestHandler = async (method, url, data) => {
// 	try {
// 		const response = await method(url, data);
// 		return processResponse(response);
// 	} catch (e) {
// 		return processErrorResponse(e);
// 	}
// };

// export const getRecord = (inputURL) => requestHandler(getAsync, `${getBaseUrl()}/${inputURL}`);

// export const postRecord = (inputURL, inputData) => requestHandler(postAsync, `${getBaseUrl()}/${inputURL}`, inputData);

// export const putRecord = (inputURL, inputData) => requestHandler(putAsync, `${getBaseUrl()}/${inputURL}`, inputData);

// export const deleteRecord = (inputURL, payload) => requestHandler(deleteAsync, `${getBaseUrl()}/${inputURL}`, payload);

// import axiosClient from './axiosClient';

// const requestHandler = async (method, url, data) => {
// 	const response = await method(url, data);
// 	return response;
// };

// export const getRecord = (inputURL) =>
// 	requestHandler((url) => axiosClient.get(url), inputURL);

// export const postRecord = (inputURL, inputData) =>
// 	requestHandler((url, data) => axiosClient.post(url, data), inputURL, inputData);

// export const putRecord = (inputURL, inputData) =>
// 	requestHandler((url, data) => axiosClient.put(url, data), inputURL, inputData);

// export const deleteRecord = (inputURL, payload) =>
// 	requestHandler((url, data) => axiosClient.delete(url, { data }), inputURL, payload);

export const getRecord = (url) => axiosClient.get(url);
export const postRecord = (url, data) => axiosClient.post(url, data);
export const patchRecord = (url, data) => axiosClient.patch(url, data);
export const putRecord = (url, data) => axiosClient.put(url, data);
export const deleteRecord = (url, data) => axiosClient.delete(url, { data });
