export function getToken() {
  const token = localStorage.getItem('token');
  if (token) {
    return (
      localStorage.getItem('Bearer') + ' ' + localStorage.getItem('token')
    );
  } else {
    return ''
  }
}
export function setLoginConfig(data) {
  return localStorage.setItem('login-config', JSON.stringify(data));
}
export function getLoginConfig() {
  return localStorage.getItem('login-config');
}
export function setToken(token) {
  return localStorage.setItem('token', token);
}

export function setTokenHead(tokenHead) {
  return localStorage.setItem('Bearer', tokenHead);
}
export function setRefreshToken(token) {
  return localStorage.setItem('refreshToken', token);
}
export function getRefreshToken() {
  return localStorage.getItem('refreshToken');
}
export function removeToken() {
  localStorage.removeItem('token');
  localStorage.removeItem('Bearer');
  localStorage.removeItem('refreshToken');
  sessionStorage.clear()
  return false;
}
export function setUserInfo(userInfo) {
  return sessionStorage.setItem('userInfo', JSON.stringify(userInfo));
}
export function getUserInfo(userInfo) {
  return sessionStorage.getItem('userInfo');
}
