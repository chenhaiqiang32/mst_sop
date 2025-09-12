import axios from 'axios';
import { bus } from '@/utils/event-bus';
import { getToken, removeToken } from '@/utils/auth';
import router from '@/router';
import { isWujie } from '@/utils/wujie';
// create an axios instance
const service = axios.create({
  baseURL: process.env.NODE_ENV == 'development' ? '/api' : '', // url = base url + request url
  // withCredentials: true, // send cookies when cross-domain requests，
  timeout: 50000 // request timeout
});

// request interceptor
service.interceptors.request.use(
  (config) => {
    const lang = localStorage.getItem('arco-locale');
    if (lang == 'zh-CH') {
      config.headers.Language = 'zh';
    } else if (lang == 'en-US') {
      config.headers.Language = 'en';
    } else {
      config.headers.Language = 'zh';
    }
    if (config.needToken) {
      const token = getToken();
      config.headers.Authorization = token;
    }
    config.headers['User-Client'] = '3';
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
