import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import popupReducer, { type PopupStore } from './popup';
import authReducer, { loggedOut, type AuthStore } from './auth';
import { setTokenSource, setUnauthorizedHandler } from '../api/http';
import { writeToken } from '../api/tokenStorage';
import alertsReducer, { type AlertsStore } from './alerts';

export type StoreState = {
  popup: PopupStore;
  alerts: AlertsStore;
  auth: AuthStore;
};

/** Mirrors `auth.token` */
const persistence = createListenerMiddleware<StoreState>();

persistence.startListening({
  predicate: (_, current, previous) =>
    current.auth.token !== previous.auth.token,
  effect: (_, api) => writeToken(api.getState().auth.token),
});

export const store = configureStore({
  reducer: {
    popup: popupReducer,
    alerts: alertsReducer,
    auth: authReducer,
  },
  // Without this the listener above never runs and the token is not saved
  middleware: (getDefault) => getDefault().prepend(persistence.middleware),
});

// Keeps the explicit `StoreState` shape in sync with the reducers above
store.getState() satisfies StoreState;

export type AppDispatch = typeof store.dispatch;

setTokenSource(() => store.getState().auth.token);
setUnauthorizedHandler(() => store.dispatch(loggedOut()));
