export enum AutoRefreshGridEnum {
	default = 60,
	dashbaord = 900,
	newGridRefresh = 15,
	autoGridRefresh = 60,
}

export enum GridColumnWidthEnum {
	xsColumn = 50,
	smColumn = 100,
	mdColumn = 140,
	lgColumn = 150,
	xlColumn = 200,
	xxlColumn = 250,
	xxxlColumn = 300,
}

export enum ShipmentSourceEnum {
	bidApp = 1,
	customerConnectApp = 2,
	bidAppCreateOrder = 3,
	commandCenterCreateOrder = 4,
}

export enum AwardTimerEnum {
	minutes = 15,
	seconds = 2,
}

export enum ReserveTimerEnum {
	minutes = 30,
	seconds = 30,
}

export enum TeamSizeEnum {
	single = 1,
	team = 2,
	relay = 3,
}

export enum ShipmentTimerEnum {
	minutes = 1,
	seconds = 5,
}

export enum BidSubmissionEnum {
	bidForm = 1,
	declineForm = 2,
	reBidForm = 3,
}

export enum GridMinResizableWidthEnum {
	value = 100,
}

export enum ExpirationTimerEnum {
	success = 600000, // 10 Min
	warning = 300000, // 5 min
	error = 180000, // 3 Min
}

export enum FreightDimensionMaxLengthEnum {
	value = 10,
}

export enum EmailContentEnum {
	bidByLink = 1,
	bidByEmail = 2,
	value = 3,
}

export enum FreightDetailLineItemEnum {
	value = 10,
}

export enum LoadPlannerExpireTimeEnum {
	minutes = 15,
}

export enum AssignToMaxLengthEnum {
	value = 5,
}

export enum OfferRateMarginEnum {
	value = 10,
}

export enum BroadCastTypeEnum {
	value = 1,
}

export enum AccessoryDetailLineItemEnum {
	value = 10,
}

export enum VehicleMatchScreenEnum {
	radiusLimit = 300,
	hourLimit = 24,
	minutesLimit = 60,
}
