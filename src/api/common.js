import request from '@/utils/request'
// 获取腾讯COS
export function getCOSParams(params) {
  return request({
    url: `/api/sop/credential/cos`,
    method: 'get',
    needToken: true
  })
}
export function updateExecutor(data) {
  return request({
    url: `/api/sop/exec/user/${data.sopId}`,
    method: 'post',
    needToken: true,
    data: data.users
  })
}
export function getExecutorTree(params) {
  return request({
    url: `/api/sop/company/treeData`,
    method: 'get',
    needToken: true
  })
}
export function getExecutorList(params) {
  return request({
    url: `/api/sop/userCompany/searchUsers`,
    method: 'get',
    needToken: true,
    params
  })
}
//
export function getTemplate(params) {
  return request({
    url: `/api/sop/basic/template/${params.templateKey}`,
    method: 'get',
    needToken: true,
    params
  })
}
// 获取关联云文档
export function getCloudDocument(params) {
  return request({
    url: `/api/sop/main/ext/sopDatum`,
    method: 'get',
    needToken: true,
    params
  })
}
