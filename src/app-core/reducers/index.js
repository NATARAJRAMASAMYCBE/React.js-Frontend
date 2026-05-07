import { combineReducers } from 'redux';
import { AdminToolsReducer } from './admin-tools-reducer';
import { BrokeredShipmentReducer } from './brokered-shipment-reducer';
import { CommonReducer } from './common-reducer';
import { DispatchDetailsReducer } from './dispatch-details-reducer';
import { DispatchedShipmentReducer } from './dispatched-shipment-reducer';
import { DriverInsightReducer } from './driver-insight-reducer';
import { DriverReportCardReducer } from './driver-report-card-reducer';
import { LoadPlannerReducer } from './load-planner-reducer';
import { LoadPlannerTrackingReducer } from './load-planner-tracking-reducer';
import { LoginHistoryReducer } from './login-history-reducer';
import { QuoteListReducer } from './quote-list-reducer';
import { VehicleMatchesReducer } from './vehicle-matches-reducer';

export default combineReducers({
	commonState: CommonReducer,
	dispatchDetailsState: DispatchDetailsReducer,
	loadPlannerState: LoadPlannerReducer,
	loadPlannerTrackingState: LoadPlannerTrackingReducer,
	vehicleMatchesState: VehicleMatchesReducer,
	dispatchedShipmentState: DispatchedShipmentReducer,
	brokeredShipmentState: BrokeredShipmentReducer,
	driverInsightState: DriverInsightReducer,
	driverReportCardState: DriverReportCardReducer,
	loginHistoryState: LoginHistoryReducer,
	quoteState: QuoteListReducer,
	adminToolsState: AdminToolsReducer,
});
