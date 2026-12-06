import React from 'react';
import ReactDOM from 'react-dom/client';
import App from 'App';
import { Provider as StoreProvider } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import moment from 'moment';

import { store } from './store';

import './styles.css';
import 'moment/locale/en-au';
import 'react-toastify/dist/ReactToastify.css';

moment.locale('en-au');

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <StoreProvider store={store}>
      <App />
      <ToastContainer position="top-center" hideProgressBar closeOnClick={false} />
    </StoreProvider>
  </React.StrictMode>,
);
