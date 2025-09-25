import request from '@/utils/request';

export function handleGetUserInfo(params) {
  return request({
    url: '/api/sop/userCompany/userInfo',
    method: 'GET',
    needToken: true
  });
}

// 企业组织结构树（不包含客户）
export function getOrgAllTreeData(params) {
  return request({
    url: '/api/sop/company/treeData',
    method: 'get',
    needToken: true
  });
}
// 企业组织结构树（包含客户）
export function getOrgPossessionsData(params) {
  return request({
    url: '/api/sop/company/treeDataAll',
    method: 'get',
    needToken: true
  });
}
// 获取公有云COS文件上传
export function getCOSParams(params) {
  return request({
    url: `/api/sop/file/upload/credential`,
    method: 'get',
    needToken: true,
    params
  });
}
// 私有化文件上传
export function uploadFileMinio(data, headers) {
  console.log(headers);

  return request({
    url: `/api/document/minio/file/upload`,
    method: 'post',
    needToken: true,
    data,
    headers
  });
}

export function getAwsParams(params) {
  return request({
    url: `/api/sop/file/upload-url`,
    method: 'get',
    needToken: true,
    params
  });
}

// 获取当前人员套餐
export function companySetMeal(params) {
  return request({
    url: `/api/signal/member/relation`,
    method: 'get',
    needToken: true,
    params
  });
}
// 获取平台信息
export function getPlatformInfo(params) {
  return request({
    url: `/api/sop/page/dynamic/config`,
    method: 'get',
    needToken: false,
    params
  });
}
// 获取快捷入口
export function getQuickList() {
  return request({
    url: `/api/sop/quick/list`,
    method: 'get',
    needToken: true
  });
}
// 获取跳转的token

export function getApplicationCode(params) {
  return request({
    url: `/api/sop/authen/v1/authorize`,
    method: 'get',
    needToken: true,
    params
  });
}
