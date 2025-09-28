import request from '@/utils/request';

// 账号密码登录
export function LoginApi(data) {
  return request({
    url: '/api/sop/user/login',
    method: 'post',
    needToken: false,
    data
  });
}
// 刷新token
export function refreshToken(data) {
  return request({
    url: '/api/sop/user/refreshToken',
    method: 'post',
    needToken: false,
    data
  });
}
// 自动登录
export function getTokenByCode(data) {
  return request({
    url: '/api/sop/user/oauth/token',
    method: 'post',
    needToken: false,
    data
  });
}
// 登出
export function logout(data) {
  return request({
    url: '/api/sop/user/loginOut',
    method: 'put',
    needToken: true,
    data
  });
}
// 获取个人信息
export function getUserInfo() {
  return request({
    url: '/api/sop/user/info',
    method: 'get',
    needToken: true
  });
}
// 获取眼镜登录二维码
export function getArLoginQrCode() {
  return request({
    url: '/api/sop/user/qrCode/glass',
    method: 'get',
    needToken: true
  });
}
// 第三方免登录获取access_token
export function getAccessTokenByCode(data) {
  return request({
    url: '/api/manage/workOrder/oauth/token',
    method: 'post',
    needToken: false,
    data
  });
}

// 批量获取存储桶预览URL
export function getBatchPreviewUrls(data) {
  return request({
    url: '/api/sop/file/preview-url/batch',
    method: 'post',
    needToken: true,
    data
  });
}
