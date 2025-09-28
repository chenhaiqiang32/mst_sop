/**
 * 存储桶key替换工具函数
 * 用于在渲染时替换存储桶key为预览URL，不修改原始数据
 */

import { getBatchPreviewUrls } from '@/api/login';

// 存储桶配置 - 只处理以 sop/company_ 开头的字符串
const BUCKET_KEY_PREFIX = 'sop/company_';

// 检查字符串是否为存储桶key
const isBucketKey = (str) => {
  if (typeof str !== 'string') return false;

  // 只检查是否以 sop/company_ 开头
  return str.startsWith(BUCKET_KEY_PREFIX);
};

// URL缓存，避免重复请求
const urlCache = new Map();

/**
 * 获取替换后的URL（同步版本，用于Vue模板）
 * @param {string} originalUrl - 原始URL
 * @returns {string} - 替换后的URL
 */
export const getReplacedUrl = (originalUrl) => {
  if (!originalUrl || typeof originalUrl !== 'string') {
    return originalUrl;
  }

  // 检查缓存
  if (urlCache.has(originalUrl)) {
    return urlCache.get(originalUrl);
  }

  // 检查是否为存储桶key
  if (!isBucketKey(originalUrl)) {
    urlCache.set(originalUrl, originalUrl);
    return originalUrl;
  }

  // 如果是存储桶key但缓存中没有，先返回原始URL，然后异步获取预览URL
  // 异步获取预览URL并更新缓存
  getReplacedUrlAsync(originalUrl).then(previewUrl => {
    // 更新缓存，触发Vue重新渲染
    urlCache.set(originalUrl, previewUrl);
    // 这里可以触发Vue的响应式更新，但需要组件配合
  }).catch(error => {
    console.error('异步获取预览URL失败:', error);
    urlCache.set(originalUrl, originalUrl);
  });

  // 立即返回原始URL，避免阻塞渲染
  return originalUrl;
};

/**
 * 异步获取替换后的URL
 * @param {string} originalUrl - 原始URL
 * @returns {Promise<string>} - 替换后的URL
 */
export const getReplacedUrlAsync = async (originalUrl) => {
  if (!originalUrl || typeof originalUrl !== 'string') {
    return originalUrl;
  }

  // 检查缓存
  if (urlCache.has(originalUrl)) {
    return urlCache.get(originalUrl);
  }

  // 检查是否为存储桶key
  if (!isBucketKey(originalUrl)) {
    urlCache.set(originalUrl, originalUrl);
    return originalUrl;
  }

  try {
    // 调用批量获取预览URL接口
    const response = await getBatchPreviewUrls({
      objectKeys: [originalUrl]
    });

    if (response && response.data && response.data[originalUrl]) {
      const previewUrl = response.data[originalUrl].previewUrl;
      if (previewUrl) {
        urlCache.set(originalUrl, previewUrl);
        return previewUrl;
      }
    }

    // 如果获取失败，返回原始URL
    urlCache.set(originalUrl, originalUrl);
    return originalUrl;
  } catch (error) {
    console.error('获取预览URL失败:', error);
    // 出错时返回原始URL
    urlCache.set(originalUrl, originalUrl);
    return originalUrl;
  }
};

/**
 * 批量获取替换后的URLs
 * @param {Array<string>} urls - 原始URL数组
 * @returns {Promise<Array<string>>} - 替换后的URL数组
 */
export const getReplacedUrls = async (urls) => {
  if (!Array.isArray(urls) || urls.length === 0) {
    return urls;
  }

  // 过滤出需要处理的存储桶keys
  const bucketKeys = urls.filter(url => isBucketKey(url));

  if (bucketKeys.length === 0) {
    return urls;
  }

  try {
    // 调用批量获取预览URL接口
    const response = await getBatchPreviewUrls({
      objectKeys: bucketKeys
    });

    if (response && response.data) {
      // 构建URL映射
      const urlMap = {};
      for (const [key, value] of Object.entries(response.data)) {
        if (value && value.previewUrl) {
          urlMap[key] = value.previewUrl;
        }
      }

      // 替换URLs
      return urls.map(url => {
        if (urlCache.has(url)) {
          return urlCache.get(url);
        }

        const replacedUrl = urlMap[url] || url;
        urlCache.set(url, replacedUrl);
        return replacedUrl;
      });
    }

    return urls;
  } catch (error) {
    console.error('批量获取预览URL失败:', error);
    return urls;
  }
};

/**
 * 清除URL缓存
 */
export const clearUrlCache = () => {
  urlCache.clear();
};

/**
 * 检查URL是否为存储桶key
 * @param {string} url - 要检查的URL
 * @returns {boolean} - 是否为存储桶key
 */
export const checkIsBucketKey = (url) => {
  return isBucketKey(url);
};
