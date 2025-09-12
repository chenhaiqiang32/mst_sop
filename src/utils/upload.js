import COS from "cos-js-sdk-v5";
export function COSUpload(file, cosParams, path) {
  return new Promise((resolve, reject) => {
    const cos = new COS({
      // 必选参数
      getAuthorization: function (options, callback) {
        // eslint-disable-next-line node/no-callback-literal
        callback({
          TmpSecretId: cosParams.tmpSecretId,
          TmpSecretKey: cosParams.tmpSecretKey,
          StartTime: cosParams.startTime, // 时间戳，单位秒，如：1580000000
          ExpiredTime: cosParams.expiredTime, // 时间戳，单位秒，如：1580000000
          SecurityToken: cosParams.sessionToken, // 如果是临时密钥计算出来的签名，需要提供 XCosSecurityToken
          ScopeLimit: true, // 细粒度控制权限需要设为 true，会限制密钥只在相同请求时重复使用
        });
      },
      // 可选参数
      FileParallelLimit: 1, // 控制文件上传并发数
      ChunkParallelLimit: 3, // 控制单个文件下分片上传并发数
      ProgressInterval: 1000, // 控制上传的 onProgress 回调的间隔
    });
    cos.putObject(
      {
        Bucket: cosParams.bucket,
        /* 必须 */
        Region: cosParams.region,
        /* 存储桶所在地域，必须字段 */
        Key: path,
        /* 必须 */
        Body: file, // 上传文件对象
      },
      function (_err, data) {
        if (data.statusCode == 200) {
          resolve(data);
        } else {
          reject(_err);
        }
      }
    );
  });
}
