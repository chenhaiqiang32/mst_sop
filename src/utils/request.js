import axios from 'axios';
import { bus } from '@/utils/event-bus';
import { getToken, removeToken } from '@/utils/auth';
import router from '@/router';
import { isWujie } from '@/utils/wujie';

// 全局语言状态管理
let globalLanguage = 'zh-CN';

// 设置全局语言的函数
export const setGlobalLanguage = (language) => {
  globalLanguage = language;
};

// 获取全局语言的函数
export const getGlobalLanguage = () => {
  return globalLanguage;
};
// create an axios instance
const service = axios.create({
  baseURL: process.env.NODE_ENV == 'development' ? '/api' : '', // url = base url + request url
  // withCredentials: true, // send cookies when cross-domain requests，
  timeout: 50000 // request timeout
});

// request interceptor
service.interceptors.request.use(
  (config) => {
    // 根据全局语言状态设置 Language 头部
    if (globalLanguage === 'zh-CN') {
      config.headers.Language = 'zh';
    } else if (globalLanguage === 'en-US') {
      config.headers.Language = 'en';
    } else {
      config.headers.Language = 'zh';
    }
    if (config.needToken) {
      const token = getToken();
      config.headers.Authorization = token;
    }
    config.headers['User-Client'] = '3';
    // 动态设置语言头部
    config.headers['Accept-Language'] = globalLanguage;
    console.log('请求头部设置 - Accept-Language:', globalLanguage, 'Language:', config.headers.Language, 'URL:', config.url);
    return config;
  },
  (error) => {
    // do something with request error
    console.log(error); // for debug
    return Promise.reject(error);
  }
);

// response interceptor
service.interceptors.response.use(
  /**
   * If you want to get http information such as headers or status
   * Please return  response => response
   */

  /**
   * Determine the request status by custom code
   * Here is just an example
   * You can also judge the status by HTTP Status Code
   */
  (response) => {
    const res = response.data;
    // if the custom code is not 20000, it is judged as an error.
    if ([401].includes(res.code)) {
      // 刷新refreshToken
      bus.$emit('token-refresh')
      return res;
    }
    if ([403].includes(res.code)) {
      // 刷新refreshToken
      router.push({
        name: 'NoPermission'
      });
      return false;
    }
    if ([20408].includes(res.code)) {
      // todo 通知父应用账户被登陆了
      if (isWujie()) {
        window?.$wujie?.bus?.$emit('REPEAT_LOGIN', {
          name: 'login'
        })
      }
      return res;
    }
    return res;
  },
  (error) => {
    console.log('err' + error); // for debug
    return Promise.reject(error);
  }
);

export default service;
