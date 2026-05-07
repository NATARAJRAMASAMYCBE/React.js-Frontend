import { QueryClientProvider } from '@tanstack/react-query';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ToastContainer } from 'react-toastify';
import { queryClient } from './app-core/services/query-client.js';
import App from './App.jsx';
import './index.scss';

// ✅ AG Grid setup
ModuleRegistry.registerModules([AllCommunityModule]);

// Render app
createRoot(document.getElementById('root')).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<App />
			<ToastContainer />
		</QueryClientProvider>
	</StrictMode>
);
