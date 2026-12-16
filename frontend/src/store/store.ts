import { setTokenSource, setUnauthorizedHandler } from '../api/http';
import { authStore, loggedOut } from './auth';

/** Connects the API client to the auth state. Imported once by `App` */
setTokenSource(() => authStore.get().token);
setUnauthorizedHandler(loggedOut);
