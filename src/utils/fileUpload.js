import { COSUpload } from '@/utils/upload';
import { uploadFileMinio } from '@/api/user';

/**
 * 文件上传工具类
 */
export default class FileUploadUtil {
  /**
   * 上传文件到服务器
   * @param {File} file - 要上传的文件
   * @param {string} sopId - SOP ID
   * @param {Object} store - Vuex store 实例
   * @returns {Promise<string>} 返回文件URL
   */
  static async uploadFile(file, sopId, store) {
    try {
      const projectVersions = store.getters.common.projectVersions;
      
      if (projectVersions == 1) {
        return await this.handlePublicUpload(file, sopId, store);
      } else if (projectVersions == 2) {
        return await this.handlePrivateUpload(file, sopId, store);
      } else {
        throw new Error('未知的项目版本配置');
      }
    } catch (error) {
      console.error('文件上传失败:', error);
      throw error;
    }
  }

  /**
   * 公共云上传
   * @param {File} file - 要上传的文件
   * @param {string} sopId - SOP ID
   * @param {Object} store - Vuex store 实例
   * @returns {Promise<string>} 返回文件URL
   */
  static async handlePublicUpload(file, sopId, store) {
    const userInfo = store.getters.user.userInfo;
    const path = `/${userInfo.companyId}/sop/${sopId}/${file.name}`;
    
    const res = await store.dispatch('user/getCOSParams', {
      isTmp: 0,
      name: file.name,
      path,
      size: file.size
    });

    if (res.code != 200) {
      throw new Error(res.msg || '获取上传参数失败');
    }

    if (!res.data.region) {
      // 如果没有region，使用私有云上传
      return await this.handlePrivateUpload(file, sopId, store, res.data.sessionToken, res.data.basicPath);
    }

    const cosRes = await COSUpload(
      file,
      res.data,
      `${res.data.basicPath}sop/${sopId}/${file.name}`
    );

    if (cosRes.statusCode == 200) {
      return 'https://' + cosRes.Location;
    } else {
      throw new Error('COS上传失败');
    }
  }

  /**
   * 私有云上传
   * @param {File} file - 要上传的文件
   * @param {string} sopId - SOP ID
   * @param {Object} store - Vuex store 实例
   * @param {string} token - 上传token（可选）
   * @param {string} basicPath - 基础路径（可选）
   * @returns {Promise<string>} 返回文件URL
   */
  static async handlePrivateUpload(file, sopId, store, token, basicPath) {
    const formData = new FormData();
    formData.append('file', file);
    
    let uploadPath;
    if (basicPath) {
      uploadPath = `/${basicPath}/sop/${sopId}/${file.name}`;
    } else {
      const userInfo = store.getters.user.userInfo;
      uploadPath = `/${userInfo.companyId}/sop/${sopId}/${file.name}`;
    }
    
    formData.append('path', uploadPath);

    const res = await uploadFileMinio(formData, { token });
    
    if (res.code != 200) {
      throw new Error(res.msg || 'Minio上传失败');
    }

    return res.data.url;
  }

  /**
   * 验证文件类型
   * @param {File} file - 要验证的文件
   * @param {Array} allowedTypes - 允许的文件类型
   * @returns {boolean} 是否通过验证
   */
  static validateFileType(file, allowedTypes = ['image/bmp', 'image/png', 'image/jpeg', 'image/gif']) {
    return allowedTypes.includes(file.type);
  }

  /**
   * 将Canvas转换为File对象
   * @param {HTMLCanvasElement} canvas - Canvas元素
   * @param {string} filename - 文件名
   * @param {string} type - 文件类型
   * @param {number} quality - 图片质量
   * @returns {Promise<File>} 返回File对象
   */
  static canvasToFile(canvas, filename = 'image.png', type = 'image/png', quality = 1.0) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], filename, { type });
          resolve(file);
        } else {
          reject(new Error('Canvas转换失败'));
        }
      }, type, quality);
    });
  }
}
