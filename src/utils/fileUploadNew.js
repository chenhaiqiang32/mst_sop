import { getAwsParams } from '@/api/user';

/**
 * 新的文件上传工具类
 * 统一使用AWS存储桶进行文件上传
 */
export default class FileUploadUtilNew {
  /**
   * 上传文件到存储桶
   * @param {File} file - 要上传的文件
   * @param {string} sopId - SOP ID
   * @param {string} stepId - 步骤ID（可选）
   * @param {string} folder - 文件夹类型（如：icon, multimedia, attachment等）
   * @returns {Promise<Object>} 返回上传结果 {url: string, objectKey: string}
   */
  static async uploadFile(file, sopId, stepId = '', folder = '') {
    try {
      // 1. 生成文件名：文件名_时间戳
      const timestamp = new Date().getTime();
      const fileExtension = file.name.split('.').pop();
      const fileNameWithoutExt = file.name.replace(/\.[^/.]+$/, '');
      const objectKey = `${fileNameWithoutExt}_${timestamp}.${fileExtension}`;

      // 2. 获取存储桶信息
      const bucketInfo = await this.getBucketInfo(objectKey);

      // 3. 上传文件到存储桶
      await this.uploadToBucket(file, bucketInfo.uploadUrl);

      // 4. 返回结果
      return {
        url: bucketInfo.previewUrl,
        objectKey: bucketInfo.objectKey
      };
    } catch (error) {
      console.error('文件上传失败:', error);
      throw error;
    }
  }

  /**
   * 获取存储桶信息
   * @param {string} objectKey - 存储桶key
   * @returns {Promise<Object>} 返回存储桶信息 {objectKey, uploadUrl, previewUrl}
   */
  static async getBucketInfo(objectKey) {
    try {
      const response = await getAwsParams({
        fileName: objectKey
      });

      if (response.code !== 200) {
        throw new Error(response.msg || '获取存储桶信息失败');
      }

      const data = response.data;
      if (!data.objectKey || !data.uploadUrl || !data.previewUrl) {
        throw new Error('存储桶信息不完整');
      }

      return {
        objectKey: data.objectKey,
        uploadUrl: data.uploadUrl,
        previewUrl: data.previewUrl
      };
    } catch (error) {
      console.error('获取存储桶信息失败:', error);
      throw error;
    }
  }

  /**
   * 上传文件到存储桶
   * @param {File} file - 要上传的文件
   * @param {string} uploadUrl - 上传地址
   * @returns {Promise<void>}
   */
  static async uploadToBucket(file, uploadUrl) {
    try {
      // 处理 uploadUrl：本地环境需要拼接 /api 走代理，线上环境直接使用原地址
      let processedUrl = uploadUrl
      const storageIndex = uploadUrl.indexOf('/api/storage/')

      if (storageIndex !== -1) {
        // 判断是否为本地环境
        const isLocal = process.env.NODE_ENV === 'development' ||
                       window.location.hostname === 'localhost' ||
                       window.location.hostname === '127.0.0.1'

        if (isLocal) {
          // 本地环境：提取 /api/storage/ 之后的路径，拼接 /api 前缀走代理
          processedUrl = '/api' + uploadUrl.substring(storageIndex)
          console.log('本地环境 - 原始上传地址:', uploadUrl)
          console.log('本地环境 - 处理后地址:', processedUrl)
        } else {
          // 线上环境：直接使用原地址，不需要代理
          console.log('线上环境 - 使用原始地址:', uploadUrl)
        }
      }

      const response = await fetch(processedUrl, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type
        }
      });

      if (!response.ok) {
        throw new Error(`上传失败: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('上传到存储桶失败:', error);
      throw error;
    }
  }

  /**
   * 验证文件类型
   * @param {File} file - 要验证的文件
   * @param {Array} allowedTypes - 允许的文件类型
   * @returns {boolean} 是否通过验证
   */
  static validateFileType(file, allowedTypes = []) {
    if (!allowedTypes.length) {
      return true;
    }
    return allowedTypes.includes(file.type);
  }

  /**
   * 验证文件大小
   * @param {File} file - 要验证的文件
   * @param {number} maxSize - 最大文件大小（字节）
   * @returns {boolean} 是否通过验证
   */
  static validateFileSize(file, maxSize = 10 * 1024 * 1024) { // 默认10MB
    return file.size <= maxSize;
  }

  /**
   * 获取文件类型
   * @param {File} file - 文件对象
   * @returns {string} 文件类型
   */
  static getFileType(file) {
    const mimeType = file.type;
    if (mimeType.startsWith('image/')) {
      return 'image';
    } else if (mimeType.startsWith('video/')) {
      return 'video';
    } else if (mimeType === 'application/pdf') {
      return 'pdf';
    } else {
      return 'other';
    }
  }

  /**
   * 生成文件对象（用于保存到表单数据）
   * @param {string} url - 文件URL
   * @param {string} objectKey - 存储桶key
   * @param {string} fileName - 原始文件名
   * @param {string} type - 文件类型
   * @returns {Object} 文件对象
   */
  static createFileObject(url, objectKey, fileName, type) {
    return {
      url: url,
      objectKey: objectKey,
      name: fileName,
      type: type
    };
  }
}
