/**
 * 文件上传功能测试
 * 用于验证新的文件上传工具类是否正常工作
 */

import FileUploadUtilNew from './fileUploadNew';

/**
 * 测试文件上传功能
 */
export class FileUploadTest {
  /**
   * 测试获取存储桶信息
   * @param {string} objectKey - 测试用的objectKey
   */
  static async testGetBucketInfo(objectKey = 'test_file_1234567890.jpg') {
    try {
      console.log('开始测试获取存储桶信息...');
      const bucketInfo = await FileUploadUtilNew.getBucketInfo(objectKey);
      console.log('存储桶信息获取成功:', bucketInfo);
      return bucketInfo;
    } catch (error) {
      console.error('获取存储桶信息失败:', error);
      throw error;
    }
  }

  /**
   * 测试文件类型验证
   */
  static testFileTypeValidation() {
    console.log('开始测试文件类型验证...');
    
    // 模拟文件对象
    const imageFile = { type: 'image/jpeg', name: 'test.jpg' };
    const videoFile = { type: 'video/mp4', name: 'test.mp4' };
    const pdfFile = { type: 'application/pdf', name: 'test.pdf' };
    
    // 测试图片类型验证
    const isImageValid = FileUploadUtilNew.validateFileType(imageFile, ['image/jpeg', 'image/png']);
    console.log('图片类型验证结果:', isImageValid);
    
    // 测试文件类型获取
    const imageType = FileUploadUtilNew.getFileType(imageFile);
    const videoType = FileUploadUtilNew.getFileType(videoFile);
    const pdfType = FileUploadUtilNew.getFileType(pdfFile);
    
    console.log('文件类型识别结果:', {
      image: imageType,
      video: videoType,
      pdf: pdfType
    });
    
    return {
      imageValid: isImageValid,
      types: { image: imageType, video: videoType, pdf: pdfType }
    };
  }

  /**
   * 测试文件对象创建
   */
  static testCreateFileObject() {
    console.log('开始测试文件对象创建...');
    
    const fileObject = FileUploadUtilNew.createFileObject(
      'https://example.com/test.jpg',
      'test_object_key_123',
      'test.jpg',
      'image'
    );
    
    console.log('创建的文件对象:', fileObject);
    return fileObject;
  }

  /**
   * 运行所有测试
   */
  static async runAllTests() {
    console.log('=== 开始文件上传功能测试 ===');
    
    try {
      // 测试文件类型验证
      this.testFileTypeValidation();
      
      // 测试文件对象创建
      this.testCreateFileObject();
      
      // 注意：实际的文件上传测试需要真实的文件对象，这里只做接口测试
      console.log('=== 文件上传功能测试完成 ===');
      return true;
    } catch (error) {
      console.error('测试过程中出现错误:', error);
      return false;
    }
  }
}

// 在开发环境下自动运行测试
if (process.env.NODE_ENV === 'development') {
  // 延迟执行，确保页面加载完成
  setTimeout(() => {
    FileUploadTest.runAllTests();
  }, 2000);
}
