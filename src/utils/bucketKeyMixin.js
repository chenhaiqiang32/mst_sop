/**
 * 存储桶key替换Vue Mixin
 * 提供响应式的URL替换功能
 */

import { getReplacedUrlAsync } from './bucketKeyReplacer';

export const bucketKeyMixin = {
  data() {
    return {
      // 存储替换后的URLs
      replacedUrls: {}
    };
  },
  methods: {
    /**
     * 获取替换后的URL（响应式版本）
     * @param {string} originalUrl - 原始URL
     * @returns {string} - 替换后的URL
     */
    getReplacedUrl(originalUrl) {
      if (!originalUrl || typeof originalUrl !== 'string') {
        return originalUrl;
      }

      // 如果已经有替换后的URL，直接返回
      if (this.replacedUrls[originalUrl]) {
        return this.replacedUrls[originalUrl];
      }

      // 检查是否为存储桶key
      const isBucketKey = this.checkIsBucketKey(originalUrl);
      if (!isBucketKey) {
        this.$set(this.replacedUrls, originalUrl, originalUrl);
        return originalUrl;
      }

      // 异步获取预览URL
      this.fetchPreviewUrl(originalUrl);
      
      // 先返回原始URL
      return originalUrl;
    },

    /**
     * 异步获取预览URL
     * @param {string} originalUrl - 原始URL
     */
    async fetchPreviewUrl(originalUrl) {
      try {
        const previewUrl = await getReplacedUrlAsync(originalUrl);
        // 使用Vue的响应式更新
        this.$set(this.replacedUrls, originalUrl, previewUrl);
      } catch (error) {
        console.error('获取预览URL失败:', error);
        this.$set(this.replacedUrls, originalUrl, originalUrl);
      }
    },

    /**
     * 检查URL是否为存储桶key
     * @param {string} url - 要检查的URL
     * @returns {boolean} - 是否为存储桶key
     */
    checkIsBucketKey(url) {
      if (typeof url !== 'string') return false;
      
      // 只检查是否以 sop/company_ 开头
      return url.startsWith('sop/company_');
    }
  }
};
