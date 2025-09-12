export const isWujie = () => {
  return window.__POWERED_BY_WUJIE__;
}

// export type WujieWindowOpenParams = {
//   routeUrl: string; // todo: router.resolve出来的url eg：'#/chat?code=c73331bc64c8423894a5512eb21edd6c&type=1'
//   appId: string;
//   target?: '_blank' | '_self';
// };
/**
 * @description 打开主应用的新窗口
 * @param {Object} params 打开窗口的参数
 * @param {String} params.routeUrl router.resolve出来的url
 * @param {String} params.appId appId
 * @param {String} params.target '_blank' | '_self';
 * @param params
 */
export const openWujieWindow = (params) => {
  if (isWujie()) {
    window?.$wujie?.bus.$emit('OPEN_NEW_WINDOW', params);
  } else {
    throw new Error('当前环境非无界环境');
  }
};

/**
 * @description 获取无界window
 * @returns {*|Window}
 */
export const getWujieWindow = () => {
  if (isWujie()) {
    return window?.$wujie?.props?.parentWindow;
  }
  return window
}
