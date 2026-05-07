import { CommonConstants } from 'app-core/constants/common-constants';
import { msalInstance } from '../../main';

/**
 * Logs-out user from Microsoft account
 * For more information on sign-out refer below URL
 * https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-browser/docs/logout.md#skipping-the-server-sign-out
 */
const logoutFromAzureAD = async () => {
	const accounts = msalInstance.getAllAccounts();

	if (accounts && accounts.length === 1) {
		localStorage.setItem(CommonConstants.messageField, CommonConstants.userLoggedOut);
		await msalInstance.logoutPopup({
			account: accounts[0],
			//postLogoutRedirectUri: 'https://localhost:44311/RedirectToLogin'
			mainWindowRedirectUri: import.meta.env.VITE_LOGOUT_MAIN_WINDOW_REDIRECT_URI,
		});
	} else {
		console.error('More then one login account found!!!');
	}
};

export { logoutFromAzureAD };
