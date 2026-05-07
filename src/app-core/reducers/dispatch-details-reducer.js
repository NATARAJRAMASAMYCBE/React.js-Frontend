import { DispatchDetailsReducerConstants } from '../constants/reducer-contants';

export const DispatchDetailsReducer = (state = {}, action) => {
	switch (action.type) {
		case DispatchDetailsReducerConstants.setShipmentDetails:
			return { ...state, shipmentDetails: action.payload };
		case DispatchDetailsReducerConstants.setOfferedRate:
			return { ...state, offeredRate: action.payload };
		default:
			return state;
	}
};
