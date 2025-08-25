
export const get_access_token = () => {
  if (!window.access_token) window.access_token = window.localStorage.getItem('access_token');
  return window.access_token;
}
