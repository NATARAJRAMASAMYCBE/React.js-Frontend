import { useEffect, useState } from 'react';
import { convertUTCDateTimeToESTDateTime, getESTDateTimeNow } from './utils';

const CountDownTimer = (targetDate) => {
	const countDownDate = new Date(convertUTCDateTimeToESTDateTime(targetDate));
	const currentESTDateObject = new Date(getESTDateTimeNow());
	const [countDown, setCountDown] = useState(countDownDate.getTime() - currentESTDateObject.getTime());

	useEffect(() => {
		const interval = setInterval(() => {
			setCountDown(countDown - 1000);
		}, 1000);

		return () => clearInterval(interval);
	}, [countDownDate]);

	return getReturnValues(countDown);
};

const getReturnValues = (countDown) => {
	const days = Math.floor(countDown / (1000 * 60 * 60 * 24));
	const hours = Math.floor((countDown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
	const minutes = Math.floor((countDown % (1000 * 60 * 60)) / (1000 * 60));
	const seconds = Math.floor((countDown % (1000 * 60)) / 1000);
	return [days, hours, minutes, seconds, countDown];
};

export { CountDownTimer };
