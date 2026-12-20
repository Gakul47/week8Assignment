// Keep the access token in JavaScript memory rather than persistent browser storage.
// It is cleared when the page is refreshed or the tab is closed.
let accessToken = null;
export const setAccessToken = (token) => { accessToken = token; };
export const getAccessToken = () => accessToken;
export const clearAccessToken = () => { accessToken = null; };
