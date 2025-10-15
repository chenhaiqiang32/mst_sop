import axios from 'axios';
import { bus } from '@/utils/event-bus';
import { getToken, removeToken } from '@/utils/auth';
import router from '@/router';
import { isWujie } from '@/utils/wujie';
import { getBatchPreviewUrls } from '@/api/login';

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

// 存储桶配置
const BUCKET_KEYS = [
  'chat/company_',
  'sop/company_',
  'avatar/',
  'manage/company_',
  'meeting/company_',
  'operation/company_'
];
const EXCLUDE_URLS = ['/api/sop/file/upload-url'];
// POST 请求白名单：需要进行存储桶key替换的POST接口
const POST_INCLUDE_URLS = ['/api/sop/main'];

// 检查字符串是否为存储桶key
const isBucketKey = (str) => {
  if (typeof str !== 'string') return false;

  // 检查字符串是否以存储桶key模式开头
  for (const bucketKey of BUCKET_KEYS) {
    if (str.startsWith(bucketKey)) {
      return true;
    }
  }

  // 检查是否匹配存储桶URL模式 (sop/company_数字/...)
  const bucketPattern = /^sop\/company_\d+\//;
  if (bucketPattern.test(str)) {
    return true;
  }

  return false;
};

// 递归遍历数据结构，收集存储桶keys
const collectBucketKeys = (data, bucketKeys = new Set()) => {
  if (typeof data === 'string') {
    // 使用新的检测逻辑
    if (isBucketKey(data)) {
      bucketKeys.add(data);
    }
  } else if (Array.isArray(data)) {
    data.forEach(item => collectBucketKeys(item, bucketKeys));
  } else if (data && typeof data === 'object') {
    Object.values(data).forEach(value => collectBucketKeys(value, bucketKeys));
  }
  return bucketKeys;
};

// 递归替换数据结构中的存储桶keys
const replaceBucketKeys = (data, urlMap) => {
  if (typeof data === 'string') {
    // 使用新的检测逻辑
    if (isBucketKey(data)) {
      const previewUrl = urlMap[data];
      if (previewUrl) {
        return previewUrl;
      }
    }
    return data;
  } else if (Array.isArray(data)) {
    return data.map(item => replaceBucketKeys(item, urlMap));
  } else if (data && typeof data === 'object') {
    const result = {};
    for (const [key, value] of Object.entries(data)) {
      result[key] = replaceBucketKeys(value, urlMap);
    }
    return result;
  }
  return data;
};

// 处理存储桶key替换
const handleBucketKeyReplacement = async (data, requestUrl) => {
  try {
    // 检查是否需要处理存储桶key替换
    const isGetRequest = true; // 这里假设是GET请求，实际应该从config中获取
    const shouldExclude = EXCLUDE_URLS.some(url => requestUrl.includes(url));

    if (shouldExclude) {
      return data;
    }

    // 收集所有存储桶keys
    const bucketKeys = collectBucketKeys(data);

    if (bucketKeys.size === 0) {
      return data;
    }

    // 调用批量获取预览URL接口
    const response = await getBatchPreviewUrls({
      objectKeys: Array.from(bucketKeys)
    });

    if (response && response.data) {
      // 构建URL映射对象
      const urlMap = {};
      for (const [key, value] of Object.entries(response.data)) {
        if (value && value.previewUrl) {
          urlMap[key] = value.previewUrl;
        }
      }

      // 替换数据中的存储桶keys
      return replaceBucketKeys(data, urlMap);
    }

    return data;
  } catch (error) {
    console.error('处理存储桶key替换时出错:', error);
    return data;
  }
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
  async (response) => {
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

    // 处理存储桶key替换
    const requestUrl = response.config.url;
    const method = response.config.method;
    let shouldProcess = false;

    // GET请求：不在排除列表中则处理
    if (method === 'get') {
      const shouldExclude = EXCLUDE_URLS.some(url => requestUrl.includes(url));
      shouldProcess = !shouldExclude;
    }

    // POST请求：在白名单中则处理
    if (method === 'post') {
      console.log('POST请求:', requestUrl);
      shouldProcess = POST_INCLUDE_URLS.some(url => requestUrl.includes(url));
    }

    if (shouldProcess) {
      try {
        const processedData = await handleBucketKeyReplacement(res, requestUrl);
        return processedData;
      } catch (error) {
        console.error('处理存储桶key替换时出错:', error);
        return res;
      }
    }

    return res;
  },
  (error) => {
    console.log('err' + error); // for debug
    return Promise.reject(error);
  }
);

export default service;
